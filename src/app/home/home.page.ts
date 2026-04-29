import { Component, OnInit } from '@angular/core';
import { IonicModule, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule],
})
export class HomePage implements OnInit {

  constructor(private alertController: AlertController) {}

  total: number = Number(localStorage.getItem('total') || 0);
  riwayat: any[] = [];

  ngOnInit() {
    this.loadRiwayat();
    this.mulaiPengingat();
  }

  // Tambah minum
  tambahMinum(jumlah: number) {
    this.total += jumlah;
    localStorage.setItem('total', this.total.toString());

    const data = {
      jumlah: jumlah,
      waktu: new Date().toLocaleTimeString()
    };

    this.riwayat.push(data);
    localStorage.setItem('riwayat', JSON.stringify(this.riwayat));
  }

  // Reset data
  reset() {
    this.total = 0;
    this.riwayat = [];
    localStorage.setItem('total', '0');
    localStorage.setItem('riwayat', JSON.stringify([]));
  }

  // Progress target
  persen(): number {
    return Math.min(this.total / 2000, 1);
  }

  // Warna progress
  warnaProgress(): string {
    if (this.total < 1000) return 'danger';
    if (this.total < 2000) return 'warning';
    return 'success';
  }

  // Load riwayat
  loadRiwayat() {
    const data = localStorage.getItem('riwayat');
    this.riwayat = data ? JSON.parse(data) : [];
  }

  // Popup pengingat
  async showReminderAlert() {
    const alert = await this.alertController.create({
      header: 'Pengingat',
      message: 'Waktunya minum air 💧',
      buttons: ['OK']
    });

    await alert.present();
  }

  // Pengingat tiap 1 jam
  mulaiPengingat() {
    setInterval(() => {
      this.showReminderAlert();
    }, 3600000);
  }

}