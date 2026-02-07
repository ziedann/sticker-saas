import { Button } from '@/components/ui/button';
import { TextIcon, Wand2Icon } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <TextIcon className="h-6 w-6" />
            <span className="font-bold text-xl">StickerLab</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </nav>
      </header>

      <main>
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                Transform Your Text into
                <span className="text-primary block mt-2">
                  Beautiful WhatsApp Stickers
                </span>
              </h1>
              <p className="mt-6 text-xl text-muted-foreground max-w-3xl mx-auto">
                Create stunning WhatsApp stickers from text in seconds. Choose from various fonts,
                colors, and styles to make your messages stand out.
              </p>
              <div className="mt-10 flex items-center justify-center gap-4">
                <Link href="/create">
                  <Button size="lg" className="gap-2">
                    <Wand2Icon className="h-5 w-5" />
                    Create Your First Sticker
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button size="lg" variant="outline">
                    View Pricing
                  </Button>
                </Link>
              </div>
            </div>

            <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 rounded-lg border bg-card">
                <h3 className="text-xl font-semibold">Easy to Use</h3>
                <p className="mt-2 text-muted-foreground">
                  Type your text, customize the style, and download your sticker in seconds.
                </p>
              </div>
              <div className="p-6 rounded-lg border bg-card">
                <h3 className="text-xl font-semibold">Beautiful Designs</h3>
                <p className="mt-2 text-muted-foreground">
                  Choose from a variety of fonts, colors, and backgrounds to create unique stickers.
                </p>
              </div>
              <div className="p-6 rounded-lg border bg-card">
                <h3 className="text-xl font-semibold">WhatsApp Ready</h3>
                <p className="mt-2 text-muted-foreground">
                  All stickers are optimized for WhatsApp and ready to use instantly.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} StickerLab. All rights reserved.
        </div>
      </footer>
    </div>
  );
}