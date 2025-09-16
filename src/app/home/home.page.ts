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
    const nonYoutube = ['instagram', 'twitch', 'facebook', 'tiktok'];
    this.format = nonYoutube.includes(this.platform) ? 'mp4' : 'mp4';
    this.quality = nonYoutube.includes(this.platform) ? 'best' : '360';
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
    const pattern = this.platformPatterns[this.platform];
    return pattern ? pattern.test(url) : false;
  }

  descargar(): void {
    if (!this.isValidURL(this.videoUrl)) {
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
      complete: () => {
        if (!this.downloading) return;
        this.showToast('Descarga completada', 'success');
        this.resetState();
      }
    });
  }

  private handleDownloadEvent(event: HttpEvent<Blob>): void {
    if (event.type === HttpEventType.DownloadProgress && event.total) {
      this.downloadProgress = Math.round((event.loaded / event.total) * 100);
    } else if (event.type === HttpEventType.Response) {
      this.saveFile(event);
    }
  }

  private saveFile(event: any): void {
    const header = event.headers.get('Content-Disposition');
    const filename = this.extractFilename(header);
    saveAs(new Blob([event.body], { type: event.body.type }), filename);
    this.resetState();
  }

  private extractFilename(header: string | null): string {
    let filename = 'video_descarga';
    if (header) {
      const match = header.match(/filename\*?=([^;]+)/i);
      if (match && match[1]) {
        filename = decodeURIComponent(match[1].replace(/UTF-8''/i, ''));
      }
    }
    const ext = this.platform === 'youtube' ? this.format : 'mp4';
    return filename.endsWith(`.${ext}`) ? filename : `${filename}.${ext}`;
  }

  private handleDownloadError(error: any): void {
    let msg = 'Error desconocido';
    if (error.name === 'TimeoutError') {
      msg = 'Tiempo de espera agotado';
    } else if (error.error instanceof ProgressEvent) {
      msg = 'Error de conexión con el servidor';
    } else if (error.error?.error) {
      msg = error.error.error;
    } else if (error.message) {
      msg = error.message;
    }
    this.showToast(msg, 'danger');
    this.resetState();
  }

  private showToast(message: string, color: string = 'primary'): void {
    this.toastMessage = message;
    this.toastColor = color;
    setTimeout(() => this.toastMessage = '', 4000);
  }

  private resetState(): void {
    this.downloading = false;
    this.downloadProgress = 0;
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
