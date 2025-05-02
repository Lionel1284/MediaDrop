import { HttpClient, HttpEvent, HttpEventType } from '@angular/common/http';
import { Component } from '@angular/core';
import { saveAs } from 'file-saver';
import { retry, timeout } from 'rxjs/operators';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false
})
export class HomePage {
  platform: 'youtube' | 'instagram' | 'twitch' | 'facebook' | 'tiktok' = 'youtube';
  videoUrl: string = '';
  format: 'mp4' | 'mp3' = 'mp4';
  quality: string = '360';

  downloading: boolean = false;
  downloadProgress: number = 0;
  downloadSubscription: any;
  toastMessage: string = '';
  toastColor: string = 'primary';

  readonly videoQualities: number[] = [144, 240, 360, 480, 720, 1080];
  readonly audioQualities: number[] = [64, 128, 192, 256, 320];
  isDarkMode: boolean = false;

  private readonly platformPatterns = {
    youtube: /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/,
    instagram: /^(https?:\/\/)?(www\.)?instagram\.com\/(p|reel)\/.+/,
    twitch: /^(https?:\/\/)?(www\.)?twitch\.tv\/(videos\/\d+|[^\/]+\/clip\/[^\/]+)/,
    facebook: /^(https?:\/\/)?(www\.)?(facebook\.com|fb\.watch|fb\.com)\/.+/,
    tiktok: /^(https?:\/\/)?(vm\.tiktok\.com|vt\.tiktok\.com|www\.tiktok\.com)\/.+/
  };

  constructor(private http: HttpClient) {}

  onPlatformChange(): void {
    this.videoUrl = '';
    const nonYoutubePlatforms = ['instagram', 'twitch', 'facebook', 'tiktok'];
    this.format = nonYoutubePlatforms.includes(this.platform) ? 'mp4' : this.format;
    this.quality = nonYoutubePlatforms.includes(this.platform) ? 'best' : '360';
  }

  getUrlPlaceholder(): string {
    const placeholders = {
      youtube: 'https://youtube.com/...',
      instagram: 'https://instagram.com/reel/...',
      twitch: 'https://twitch.tv/videos/... o /clip/...',
      facebook: 'https://facebook.com/... o fb.watch/...',
      tiktok: 'https://tiktok.com/@usuario/video/...'
    };
    return placeholders[this.platform] || 'URL del video';
  }

  isValidURL(url: string): boolean {
    return this.platformPatterns[this.platform].test(url);
  }

  descargar(): void {
    if (!this.videoUrl || !this.isValidURL(this.videoUrl)) {
      this.showToast('URL inválida para la plataforma seleccionada', 'warning');
      return;
    }

    this.downloading = true;
    this.downloadProgress = 0;

    const params = {
      url: this.videoUrl,
      format: this.platform === 'youtube' ? this.format : 'mp4',
      quality: this.quality
    };

    this.downloadSubscription = this.http.get('http://localhost:3000/download', {
      params,
      reportProgress: true,
      observe: 'events',
      responseType: 'blob'
    }).pipe(
      retry(2),
    ).subscribe({
      next: (event) => this.handleDownloadEvent(event),
      error: (err) => this.handleDownloadError(err),
      complete: () => this.showToast('Descarga completada', 'success')
    });
  }

  private handleDownloadEvent(event: HttpEvent<Blob>): void {
    if (event.type === HttpEventType.DownloadProgress && event.total) {
      this.downloadProgress = Math.round((event.loaded / event.total) * 100);
    } else if (event.type === HttpEventType.Response) {
      this.handleDownloadResponse(event);
    }
  }

  private handleDownloadResponse(event: any): void {
    const header = event.headers.get('Content-Disposition');
    let filename = this.generateFilename(header);

    saveAs(new Blob([event.body], { type: event.body.type }), filename);
    this.resetState();
  }

  private generateFilename(header: string | null): string {
    let filename = 'video_descarga';

    if (header) {
      const filenameMatch = header.match(/filename\*?=([^;]+)/i);
      if (filenameMatch && filenameMatch[1]) {
        filename = decodeURIComponent(filenameMatch[1].replace(/UTF-8''/i, ''));
      }
    }

    const extension = this.platform === 'youtube' ? this.format : 'mp4';
    return filename.endsWith(`.${extension}`) ? filename : `${filename}.${extension}`;
  }

  private handleDownloadError(error: any): void {
    let errorMessage = 'Error desconocido';

    if (error.name === 'TimeoutError') {
      errorMessage = 'Tiempo de espera agotado';
    } else if (error.error instanceof ProgressEvent) {
      errorMessage = 'Error de conexión con el servidor';
    } else {
      errorMessage = error.error?.error || error.message;
    }

    this.showToast(errorMessage, 'danger');
    this.resetState();
  }

  private showToast(message: string, color: string = 'primary'): void {
    this.toastMessage = message;
    this.toastColor = color;

    // Limpiar el mensaje después de 4 segundos
    setTimeout(() => {
      this.toastMessage = '';
    }, 4000);
  }

  private resetState(): void {
    this.downloading = false;
    this.downloadProgress = 0;
    this.videoUrl = '';

    if (this.downloadSubscription) {
      this.downloadSubscription.unsubscribe();
    }
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('ion-theme-dark', this.isDarkMode);

    const root = document.documentElement;
    root.style.setProperty('--ion-background-color', this.isDarkMode ? '#121212' : '#ffffff');
    root.style.setProperty('--ion-text-color', this.isDarkMode ? '#ffffff' : '#000000');
  }
}
