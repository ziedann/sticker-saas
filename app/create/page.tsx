'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Card } from '@/components/ui/card';
import { ShipWheel as ColorWheel, Download, Type, AlignLeft, AlignCenter, AlignRight, AlignJustify, LetterText as LetterSpacing, PaintBucket, MoveVertical } from 'lucide-react';
import { StickerPreview } from '@/components/sticker-preview';

export default function CreatePage() {
  const [text, setText] = useState('');
  const [fontSize, setFontSize] = useState(48);
  const [color, setColor] = useState('#000000');
  const [backgroundColor, setBackgroundColor] = useState('#FFFFFF');
  const [textAlign, setTextAlign] = useState<'left' | 'center' | 'right' | 'justify'>('center');
  const [letterSpacing, setLetterSpacing] = useState(0);
  const [lineHeight, setLineHeight] = useState(1.2);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleDownload = () => {
    if (!canvasRef.current) return;

    try {
      const link = document.createElement('a');
      link.href = canvasRef.current.toDataURL('image/png');
      link.download = `sticker-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Failed to download sticker:', error);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold mb-8">Create Your Sticker</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="p-6">
            <div className="space-y-6">
              <div>
                <Label htmlFor="text">Your Text</Label>
                <Input
                  id="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Type your sticker text..."
                  className="mt-2"
                />
              </div>

              <div>
                <Label>Text Alignment</Label>
                <div className="flex items-center gap-2 mt-2">
                  <Button
                    variant={textAlign === 'left' ? 'default' : 'outline'}
                    size="icon"
                    onClick={() => setTextAlign('left')}
                  >
                    <AlignLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={textAlign === 'center' ? 'default' : 'outline'}
                    size="icon"
                    onClick={() => setTextAlign('center')}
                  >
                    <AlignCenter className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={textAlign === 'right' ? 'default' : 'outline'}
                    size="icon"
                    onClick={() => setTextAlign('right')}
                  >
                    <AlignRight className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={textAlign === 'justify' ? 'default' : 'outline'}
                    size="icon"
                    onClick={() => setTextAlign('justify')}
                  >
                    <AlignJustify className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div>
                <Label>Font Size</Label>
                <div className="flex items-center gap-4 mt-2">
                  <Type className="h-4 w-4" />
                  <Slider
                    value={[fontSize]}
                    onValueChange={(value) => setFontSize(value[0])}
                    min={24}
                    max={200}
                    step={1}
                  />
                  <span className="min-w-[3ch]">{fontSize}</span>
                </div>
              </div>

              <div>
                <Label>Letter Spacing</Label>
                <div className="flex items-center gap-4 mt-2">
                  <LetterSpacing className="h-4 w-4" />
                  <Slider
                    value={[letterSpacing]}
                    onValueChange={(value) => setLetterSpacing(value[0])}
                    min={-5}
                    max={20}
                    step={1}
                  />
                  <span className="min-w-[3ch]">{letterSpacing}</span>
                </div>
              </div>

              <div>
                <Label>Line Height</Label>
                <div className="flex items-center gap-4 mt-2">
                  <MoveVertical className="h-4 w-4" />
                  <Slider
                    value={[lineHeight * 100]}
                    onValueChange={(value) => setLineHeight(value[0] / 100)}
                    min={80}
                    max={200}
                    step={5}
                  />
                  <span className="min-w-[3ch]">{lineHeight.toFixed(1)}</span>
                </div>
              </div>

              <div>
                <Label htmlFor="color">Text Color</Label>
                <div className="flex items-center gap-4 mt-2">
                  <ColorWheel className="h-4 w-4" />
                  <Input
                    id="color"
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="w-full h-10"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="backgroundColor">Background Color</Label>
                <div className="flex items-center gap-4 mt-2">
                  <PaintBucket className="h-4 w-4" />
                  <Input
                    id="backgroundColor"
                    type="color"
                    value={backgroundColor}
                    onChange={(e) => setBackgroundColor(e.target.value)}
                    className="w-full h-10"
                  />
                </div>
              </div>

              <Button className="w-full gap-2" onClick={handleDownload}>
                <Download className="h-4 w-4" />
                Download Sticker
              </Button>
            </div>
          </Card>

          <div className="flex flex-col items-center justify-center">
            <StickerPreview
              text={text}
              fontSize={fontSize}
              color={color}
              backgroundColor={backgroundColor}
              textAlign={textAlign}
              letterSpacing={letterSpacing}
              lineHeight={lineHeight}
              ref={canvasRef}
            />
          </div>
        </div>
      </div>
    </div>
  );
}