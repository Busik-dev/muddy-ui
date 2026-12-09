import { Sparkles, Zap } from 'lucide-react';
import { useState } from 'react';
import {
  Button,
  Card,
  Checkbox,
  Chip,
  Dialog,
  Disclosure,
  Input,
  MultiSelect,
  ProgressBar,
  Select,
  Spinner,
  Switch,
  Tabs,
} from '../src';

const paletteSwatches = [
  { hex: '#0f0c1a', name: 'Background' },
  { hex: '#1a152b', name: 'Surface' },
  { hex: '#241d3a', name: 'Elevated' },
  { hex: '#fe74a7', name: 'Vice Pink' },
  { hex: '#7cffdc', name: 'Neon Mint' },
  { hex: '#4adeff', name: 'Electric Cyan' },
  { hex: '#ffeea1', name: 'Sunset Gold' },
  { hex: '#8068c3', name: 'Twilight Violet' },
];

const scenarioItems = [
  { id: 'quiz', label: 'Telegram Quiz' },
  { id: 'miro', label: 'Miro Board Review' },
  { id: 'feedback', label: 'AI Feedback Summary' },
];

export function App() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>(['quiz', 'miro']);
  const [autoSend, setAutoSend] = useState(true);
  const [includeHints, setIncludeHints] = useState(true);

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-white/12 pb-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Chip color="accent">@muddy/ui</Chip>
            <Chip color="info">v0.1.0</Chip>
          </div>
          <h1 className="font-display text-4xl font-extrabold uppercase tracking-[0.04em] text-gold sm:text-5xl">
            Vice-Dark Component Kit
          </h1>
          <p className="max-w-2xl text-sm text-muted">
            React Aria + Tailwind CSS v4 primitives inspired by Grand Figma Kit
            VI — deep twilight plum surfaces, Barlow Condensed display
            typography, and neon pink/cyan highlights.
          </p>
        </div>
        <Button onPress={() => setDialogOpen(true)}>
          <Sparkles aria-hidden size={16} />
          Open Dialog
        </Button>
      </header>

      <Tabs
        label="Showcase sections"
        items={[
          {
            id: 'components',
            label: 'Components',
            content: (
              <div className="grid gap-6 md:grid-cols-2">
                <Card glow="pink">
                  <Card.Header elevated>
                    <Card.Title>Buttons &amp; Chips</Card.Title>
                    <Card.Description>
                      Condensed uppercase actions with Vice-Pink primary focus.
                    </Card.Description>
                  </Card.Header>
                  <Card.Content className="flex flex-col gap-5 pt-5">
                    <div className="flex flex-wrap items-center gap-3">
                      <Button variant="primary">Primary</Button>
                      <Button variant="secondary">Secondary</Button>
                      <Button variant="ghost">Ghost</Button>
                      <Button variant="danger">Danger</Button>
                      <Button
                        iconOnly
                        size="sm"
                        title="Quick run"
                        variant="secondary"
                      >
                        <Zap aria-hidden size={15} />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Chip>Default</Chip>
                      <Chip color="accent">Active</Chip>
                      <Chip color="info">Synced</Chip>
                      <Chip color="success">Ready</Chip>
                      <Chip color="warning">Pending</Chip>
                      <Chip color="danger">Failed</Chip>
                    </div>
                  </Card.Content>
                </Card>

                <Card glow="cyan">
                  <Card.Header elevated>
                    <Card.Title>Progress &amp; Status</Card.Title>
                    <Card.Description>
                      HUD-inspired metric bars and minimalist save spinner.
                    </Card.Description>
                  </Card.Header>
                  <Card.Content className="flex flex-col gap-4 pt-5">
                    <ProgressBar label="Quiz Accuracy" tone="pink" value={84} />
                    <ProgressBar label="Quota Sync" tone="cyan" value={62} />
                    <ProgressBar
                      label="Step Pipeline"
                      tone="violet"
                      value={45}
                    />
                    <div className="flex items-center gap-4 pt-1">
                      <Spinner size="sm" />
                      <Spinner size="md" />
                      <Spinner size="lg" />
                      <span className="text-xs text-muted">
                        Background sync indicator
                      </span>
                    </div>
                  </Card.Content>
                </Card>

                <Card>
                  <Card.Header>
                    <Card.Title>Form Controls</Card.Title>
                    <Card.Description>
                      Accessible React Aria inputs, selects, and toggles.
                    </Card.Description>
                  </Card.Header>
                  <Card.Content className="flex flex-col gap-4">
                    <Input placeholder="Enter scenario name…" />
                    <Select
                      defaultSelectedKey="quiz"
                      items={scenarioItems}
                      label="Default Action"
                    />
                    <MultiSelect
                      allowsCustomValue
                      items={scenarioItems}
                      label="Pipeline Steps"
                      onChange={setSelectedTags}
                      value={selectedTags}
                    />
                  </Card.Content>
                </Card>

                <Card>
                  <Card.Header>
                    <Card.Title>Toggles &amp; Disclosure</Card.Title>
                    <Card.Description>
                      Switches, checkboxes, and collapsible detail panels.
                    </Card.Description>
                  </Card.Header>
                  <Card.Content className="flex flex-col gap-3">
                    <Switch isSelected={autoSend} onChange={setAutoSend}>
                      Auto-deliver quiz to Telegram
                    </Switch>
                    <Checkbox
                      isSelected={includeHints}
                      onChange={setIncludeHints}
                    >
                      Include hint button per question
                    </Checkbox>
                    <Disclosure
                      defaultExpanded
                      title="Advanced Runtime Details"
                    >
                      <p className="text-sm text-muted">
                        All controls are built on React Aria Components with
                        full keyboard navigation and focus-visible rings.
                      </p>
                    </Disclosure>
                  </Card.Content>
                </Card>
              </div>
            ),
          },
          {
            id: 'tokens',
            label: 'Design Tokens',
            content: (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {paletteSwatches.map((swatch) => (
                  <div
                    key={swatch.name}
                    className="flex flex-col overflow-hidden rounded border border-white/12 bg-surface"
                  >
                    <div
                      className="h-20 w-full border-b border-white/10"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <div className="flex items-center justify-between p-3">
                      <span className="font-display text-sm font-bold uppercase tracking-wider">
                        {swatch.name}
                      </span>
                      <code className="text-xs text-muted">{swatch.hex}</code>
                    </div>
                  </div>
                ))}
              </div>
            ),
          },
        ]}
      />

      <Dialog
        isOpen={dialogOpen}
        onOpenChange={setDialogOpen}
        title="Launch Scenario"
      >
        <div className="flex flex-col gap-4">
          <p className="text-sm text-muted">
            Modal overlays use a blurred twilight backdrop and the signature
            gold condensed header bar.
          </p>
          <div className="flex justify-end gap-3 pt-2">
            <Button onPress={() => setDialogOpen(false)} variant="ghost">
              Cancel
            </Button>
            <Button onPress={() => setDialogOpen(false)}>Confirm</Button>
          </div>
        </div>
      </Dialog>
    </main>
  );
}
