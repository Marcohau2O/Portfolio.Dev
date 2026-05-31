import {
  Component,
  AfterViewInit,
  OnDestroy,
  ElementRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent implements AfterViewInit, OnDestroy {
  isSubmitting = false;
  isSuccess = false;

  private canvas!: HTMLCanvasElement;
  private ctx!: CanvasRenderingContext2D;
  private animationId!: number;
  private particles: Particle[] = [];

  constructor(private elementRef: ElementRef) {}

  ngAfterViewInit(): void {
    this.createParticlesBackground();
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animationId);

    if (this.canvas?.parentNode) {
      this.canvas.parentNode.removeChild(this.canvas);
    }
  }

  async onSubmit(form: HTMLFormElement): Promise<void> {
    this.isSubmitting = true;

    await new Promise((resolve) => setTimeout(resolve, 1500));

    this.isSubmitting = false;
    this.isSuccess = true;

    setTimeout(() => {
      this.isSuccess = false;
      form.reset();
    }, 3000);
  }

  private createParticlesBackground(): void {
    this.canvas = document.createElement('canvas');

    this.canvas.style.position = 'fixed';
    this.canvas.style.top = '0';
    this.canvas.style.left = '0';
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.canvas.style.zIndex = '-2';
    this.canvas.style.pointerEvents = 'none';

    document.body.appendChild(this.canvas);

    const context = this.canvas.getContext('2d');

    if (!context) return;

    this.ctx = context;

    this.resizeCanvas();

    window.addEventListener('resize', () => {
      this.resizeCanvas();
    });

    this.initParticles();
    this.animateParticles();
  }

  private resizeCanvas(): void {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  private initParticles(): void {
    this.particles = [];

    for (let i = 0; i < 50; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        size: Math.random() * 1.5,
        speedX: Math.random() * 0.5 - 0.25,
        speedY: Math.random() * 0.5 - 0.25,
        opacity: Math.random() * 0.5,
      });
    }
  }

  private animateParticles(): void {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.particles.forEach((particle) => {
      particle.x += particle.speedX;
      particle.y += particle.speedY;

      if (particle.x > this.canvas.width) particle.x = 0;
      if (particle.x < 0) particle.x = this.canvas.width;

      if (particle.y > this.canvas.height) particle.y = 0;
      if (particle.y < 0) particle.y = this.canvas.height;

      this.ctx.fillStyle = `rgba(187, 195, 255, ${particle.opacity})`;

      this.ctx.beginPath();
      this.ctx.arc(
        particle.x,
        particle.y,
        particle.size,
        0,
        Math.PI * 2
      );

      this.ctx.fill();
    });

    this.animationId = requestAnimationFrame(() =>
      this.animateParticles()
    );
  }
}