import { Component, computed, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MonsterStoreService, EvolutionStage, MonsterStatus } from '../../services/monster-store.service';

/** Level + flavour copy shown under the monster (per evolution stage). */
const STAGE_META: Record<EvolutionStage, { level: number; label: string; description: string }> = {
  EGG: {
    level: 1,
    label: 'Egg',
    description: 'Warm & speckled, absorbing quiet study vibes.',
  },
  HATCHLING: {
    level: 2,
    label: 'Hatchling',
    description: 'Sprouting curiosity with every completed snack.',
  },
  SCHOLAR: {
    level: 3,
    label: 'Scholar',
    description: 'Diligent reading companion with round spectacles.',
  },
  GRADUATED_BEAST: {
    level: 4,
    label: 'Graduated Beast',
    description: 'Calm master of focus and deep exam prep.',
  },
};

/** Playful, zero-pressure companion tone per machine status. */
const STATUS_TONE: Record<MonsterStatus, string> = {
  IDLE: 'Calm',
  EATING: 'Nomming',
  SLEEPING: 'Sleeping',
  HUNGRY: 'Peckish',
};

@Component({
  selector: 'app-monster-sanctuary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './monster-sanctuary.component.html',
  styleUrl: './monster-sanctuary.component.css',
})
export class MonsterSanctuaryComponent {
  readonly store = inject(MonsterStoreService);

  /** One-shot celebration jump when a deadline is finished in advance. */
  readonly celebrating = signal(false);

  constructor() {
    effect((onCleanup) => {
      if (this.store.celebrateTick() > 0) {
        this.celebrating.set(true);
        // victoryJump runs 0.9 s; the +50 ms beat makes sure the class
        // outlives the keyframe. The cleanup clears a pending timer if the
        // component is destroyed (or the hop re-triggers) mid-play.
        const timer = setTimeout(() => this.celebrating.set(false), 950);
        onCleanup(() => clearTimeout(timer));
      }
    });
  }

  /** Lowercased evolution stage, used to pick the body symbol: #cram-body-… */
  readonly stageKey = computed(() => this.store.monster().stage.toLowerCase());

  /** Lowercased status, used to pick the face symbol: #cram-face-… */
  readonly statusKey = computed(() => this.store.monster().status.toLowerCase());

  /** Level + label for the current evolution stage. */
  readonly stageMeta = computed(() => STAGE_META[this.store.monster().stage]);

  /** Companion-tone label for the current status. */
  readonly statusTone = computed(() => STATUS_TONE[this.store.monster().status]);

  /** Lowercased species id for the gallery symbol: #cram-body-… */
  speciesKey(speciesId: string): string {
    return speciesId.toLowerCase();
  }

  /** Friendly roster label for a collected species variant. */
  speciesLabel(speciesId: string): string {
    const meta = STAGE_META[speciesId as EvolutionStage];
    return meta ? meta.label : speciesId;
  }

  /** Hsl tint for one collected monster's `--stage-fill` override. */
  collectedFill(hue: number): string {
    return `hsl(${hue} 42% 62%)`;
  }

  /** Tint for the ACTIVE monster from its own rolled hue (graduation re-rolls
   *  it); null → the stage's default token fill (legacy saves pre-reconcile). */
  readonly activeFill = computed<string | null>(() => {
    const hue = this.store.monster().hue;
    return hue == null ? null : `hsl(${hue} 42% 62%)`;
  });

  /** Live read of the remaining passive sleep block, in seconds.
   *  `dayTick()` re-evaluates this once per second while the tab is open. */
  readonly sleepRemainingSec = computed(() => {
    this.store.dayTick();
    const until = this.store.monster().sleepUntil;
    if (!until) return null;
    return Math.max(0, Math.round((until - Date.now()) / 1000));
  });

  /** MM:SS countdown for the break timer. */
  readonly sleepCountdown = computed(() => {
    const total = this.sleepRemainingSec();
    if (total === null) return null;
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  });

  /** Length of the current sleep block's sleeping phase, in seconds —
   *  derived from the block the feed recorded (snack 5 min, meal 20 min),
   *  minus the shared 3 s eating phase. Legacy saves without a recorded
   *  block fall back to the old uniform 25-minute meal span. */
  readonly LEGACY_BLOCK_MS = 1_503_000;

  readonly breakTotalSec = computed(() => {
    const block = this.store.monster().sleepBlockMs ?? this.LEGACY_BLOCK_MS;
    return block / 1000 - 3;
  });

  /** Break progress as 0–100, from elapsed time of the current block.
   *  A degenerate block (≤ the 3 s eating phase) reports 100 — never NaN. */
  readonly breakProgressPercent = computed(() => {
    const total = this.breakTotalSec();
    const remaining = this.sleepRemainingSec();
    if (remaining === null) return 0;
    if (total <= 0) return 100;
    const elapsed = total - remaining;
    return Math.min(100, Math.max(0, (elapsed / total) * 100));
  });

  /** Wall-clock time the break ends, as HH:mm (24h). */
  readonly breakEndTime = computed(() => {
    const until = this.store.monster().sleepUntil;
    if (!until) return null;
    const d = new Date(until);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  });
}
