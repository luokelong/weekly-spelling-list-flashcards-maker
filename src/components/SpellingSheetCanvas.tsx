import React from 'react';
import type {
  HostTier,
  PaperConfig,
  SpellingMode,
  ThemeId,
  ThemeOption,
} from '../types/print';
import {
  FLASHCARDS_PER_PAGE,
  fitWordFontSize,
  paginateFlashcards,
  scrambleSpellingWord,
} from '../utils/spellingUtils';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black & white classroom layout',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#9CA3AF]'],
  },
  {
    id: 'classroom-bright',
    name: 'Classroom Bright',
    description: 'Primary color accents with vector stars',
    isPro: true,
    swatchClasses: ['bg-[#1D4ED8]', 'bg-[#EAB308]', 'bg-[#DC2626]'],
  },
  {
    id: 'boho-neutral',
    name: 'Boho Neutral',
    description: 'Warm beige borders and rounded badges',
    isPro: true,
    swatchClasses: ['bg-[#FAF6F0]', 'bg-[#D6C5B3]', 'bg-[#B87355]'],
  },
  {
    id: 'sage-botanical',
    name: 'Sage Botanical',
    description: 'Forest green serif headers with leaf accents',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1B4D3E]', 'bg-[#84A98C]'],
  },
];

interface SpellingThemePalette {
  pageFill: string;
  headingFill: string;
  subtitleFill: string;
  mutedTextFill: string;
  wordFill: string;
  traceFill: string;
  accentPrimary: string;
  accentSecondary: string;
  accentTertiary: string;
  ruleStrong: string;
  ruleSoft: string;
  guideTop: string;
  guideMid: string;
  guideBase: string;
  headerSurface: string;
  badgeFill: string;
  badgeText: string;
  badgeStroke: string;
  cutStroke: string;
  scissorStroke: string;
  cardInnerBorder: string | null;
  titleFont: string;
  bodyFont: string;
  metaFont: string;
}

const THEME_PALETTES: Record<ThemeId, SpellingThemePalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    headingFill: '#111111',
    subtitleFill: '#4B5563',
    mutedTextFill: '#6B7280',
    wordFill: '#111111',
    traceFill: '#A8B0BA',
    accentPrimary: '#111111',
    accentSecondary: '#4B5563',
    accentTertiary: '#111111',
    ruleStrong: '#1F2937',
    ruleSoft: '#E5E7EB',
    guideTop: '#CBD5E1',
    guideMid: '#94A3B8',
    guideBase: '#475569',
    headerSurface: '#F8FAFC',
    badgeFill: '#F3F4F6',
    badgeText: '#111111',
    badgeStroke: '#D1D5DB',
    cutStroke: '#64748B',
    scissorStroke: '#475569',
    cardInnerBorder: null,
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
  },
  'classroom-bright': {
    pageFill: '#FFFFFF',
    headingFill: '#1E3A8A',
    subtitleFill: '#475569',
    mutedTextFill: '#64748B',
    wordFill: '#0F172A',
    traceFill: '#9EB4E0',
    accentPrimary: '#1D4ED8',
    accentSecondary: '#EAB308',
    accentTertiary: '#DC2626',
    ruleStrong: '#1D4ED8',
    ruleSoft: '#DBEAFE',
    guideTop: '#BFDBFE',
    guideMid: '#93C5FD',
    guideBase: '#2563EB',
    headerSurface: '#EFF6FF',
    badgeFill: '#DBEAFE',
    badgeText: '#1D4ED8',
    badgeStroke: '#93C5FD',
    cutStroke: '#3B82F6',
    scissorStroke: '#DC2626',
    cardInnerBorder: '#DBEAFE',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
  },
  'boho-neutral': {
    pageFill: '#FAF6F0',
    headingFill: '#3B2F2F',
    subtitleFill: '#6E5A4F',
    mutedTextFill: '#8C776B',
    wordFill: '#3B2F2F',
    traceFill: '#C2B3A3',
    accentPrimary: '#B87355',
    accentSecondary: '#D6C5B3',
    accentTertiary: '#8E6B5A',
    ruleStrong: '#B87355',
    ruleSoft: '#E5D9CC',
    guideTop: '#DDD1C4',
    guideMid: '#C8B7A6',
    guideBase: '#9C8472',
    headerSurface: '#F3ECE2',
    badgeFill: '#EFE6DA',
    badgeText: '#7D4E38',
    badgeStroke: '#D6C5B3',
    cutStroke: '#9C8472',
    scissorStroke: '#B87355',
    cardInnerBorder: '#D6C5B3',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
  },
  'sage-botanical': {
    pageFill: '#FFFFFF',
    headingFill: '#1B4D3E',
    subtitleFill: '#4A6359',
    mutedTextFill: '#6D8279',
    wordFill: '#172E26',
    traceFill: '#A7BEB3',
    accentPrimary: '#1B4D3E',
    accentSecondary: '#84A98C',
    accentTertiary: '#C29B47',
    ruleStrong: '#1B4D3E',
    ruleSoft: '#D9E5DE',
    guideTop: '#CBE0D4',
    guideMid: '#9EB8AA',
    guideBase: '#4B7465',
    headerSurface: '#F3F8F5',
    badgeFill: '#EAF3EE',
    badgeText: '#1B4D3E',
    badgeStroke: '#B7CFC1',
    cutStroke: '#52796F',
    scissorStroke: '#1B4D3E',
    cardInnerBorder: '#C7DACF',
    titleFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
  },
};

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}...`;
}

/**
 * Pure vector 5-point star built from <polygon> coordinates (100% svg2pdf.js safe).
 */
function VectorStar({
  cx,
  cy,
  outerR,
  innerR,
  fill,
  stroke,
  strokeWidth = 0.6,
}: {
  cx: number;
  cy: number;
  outerR: number;
  innerR: number;
  fill: string;
  stroke?: string;
  strokeWidth?: number;
}) {
  const points: string[] = [];
  for (let i = 0; i < 10; i += 1) {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const radius = i % 2 === 0 ? outerR : innerR;
    const px = Math.round((cx + Math.cos(angle) * radius) * 100) / 100;
    const py = Math.round((cy + Math.sin(angle) * radius) * 100) / 100;
    points.push(`${px},${py}`);
  }
  return (
    <polygon
      points={points.join(' ')}
      fill={fill}
      stroke={stroke ?? 'none'}
      strokeWidth={stroke ? strokeWidth : 0}
    />
  );
}

/**
 * Pure vector scissor marker oriented along a cut line (points toward +X before rotation).
 */
function VectorScissors({
  x,
  y,
  rotation = 0,
  stroke,
  scale = 1,
}: {
  x: number;
  y: number;
  rotation?: number;
  stroke: string;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}>
      {/* Finger rings */}
      <circle cx={-4.6} cy={-2.5} r={2} fill="none" stroke={stroke} strokeWidth={0.95} />
      <circle cx={-4.6} cy={2.5} r={2} fill="none" stroke={stroke} strokeWidth={0.95} />
      {/* Crossed cutting blades */}
      <line x1={-2.8} y1={-1.6} x2={5.4} y2={2.2} stroke={stroke} strokeWidth={0.95} strokeLinecap="round" />
      <line x1={-2.8} y1={1.6} x2={5.4} y2={-2.2} stroke={stroke} strokeWidth={0.95} strokeLinecap="round" />
      {/* Pivot screw */}
      <circle cx={0.1} cy={0} r={0.65} fill={stroke} />
    </g>
  );
}

/**
 * Pure vector right-pointing arrow for Answer Key rows (avoids missing Unicode glyphs in PDF).
 */
function VectorArrowRight({
  x,
  y,
  length,
  stroke,
}: {
  x: number;
  y: number;
  length: number;
  stroke: string;
}) {
  const endX = x + length;
  return (
    <g>
      <line
        x1={x}
        y1={y}
        x2={endX}
        y2={y}
        stroke={stroke}
        strokeWidth={0.9}
        strokeLinecap="round"
      />
      <polyline
        points={`${endX - 3.2},${y - 2.4} ${endX},${y} ${endX - 3.2},${y + 2.4}`}
        fill="none"
        stroke={stroke}
        strokeWidth={0.9}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/**
 * Pure vector minimalist botanical leaf sprig built from lines and ellipses (100% svg2pdf.js safe).
 */
function VectorLeafSprig({
  x,
  y,
  stemColor,
  leafColor,
  scale = 1,
  flipX = false,
}: {
  x: number;
  y: number;
  stemColor: string;
  leafColor: string;
  scale?: number;
  flipX?: boolean;
}) {
  const sx = flipX ? -scale : scale;
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx}, ${scale})`}>
      <line
        x1={-5.5}
        y1={4.5}
        x2={5.5}
        y2={-4.5}
        stroke={stemColor}
        strokeWidth={0.85}
        strokeLinecap="round"
      />
      <ellipse
        cx={-1.2}
        cy={-1.4}
        rx={3.4}
        ry={1.55}
        transform="rotate(-48 -1.2 -1.4)"
        fill={leafColor}
      />
      <ellipse
        cx={2.1}
        cy={1.6}
        rx={3.2}
        ry={1.45}
        transform="rotate(-24 2.1 1.6)"
        fill={leafColor}
      />
      <ellipse
        cx={4.8}
        cy={-3.9}
        rx={2.5}
        ry={1.25}
        transform="rotate(-38 4.8 -3.9)"
        fill={stemColor}
      />
    </g>
  );
}

export interface SpellingPageDescriptor {
  kind: 'read-trace-write' | 'word-scramble' | 'answer-key' | 'flashcards';
  flashcardPageIndex?: number;
}

export function buildSpellingPages(
  mode: SpellingMode,
  words: string[],
  includeAnswerKey: boolean
): SpellingPageDescriptor[] {
  if (mode === 'read-trace-write') {
    return [{ kind: 'read-trace-write' }];
  }
  if (mode === 'word-scramble') {
    if (includeAnswerKey && words.length > 0) {
      return [{ kind: 'word-scramble' }, { kind: 'answer-key' }];
    }
    return [{ kind: 'word-scramble' }];
  }
  const flashcardPages = paginateFlashcards(words);
  return flashcardPages.map((_, idx) => ({
    kind: 'flashcards',
    flashcardPageIndex: idx,
  }));
}

export interface SpellingSheetCanvasProps {
  title: string;
  words: string[];
  mode: SpellingMode;
  showNameDate: boolean;
  includeAnswerKey: boolean;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function SpellingSheetCanvas({
  title,
  words,
  mode,
  showNameDate,
  includeAnswerKey,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: SpellingSheetCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const centerX = widthPt / 2;
  const footerY = heightPt - marginPt - 4;
  const contentBottomY = footerY - 22;

  const displayTitle = clampText(title || 'Week 12 Spelling Words', 54);
  const pages = buildSpellingPages(mode, words, includeAnswerKey);
  const totalPages = pages.length;
  const flashcardChunks = mode === 'flashcards' ? paginateFlashcards(words) : [];

  const scrambledPairs = words.map((word, index) => ({
    index: index + 1,
    original: word,
    scrambled: scrambleSpellingWord(word, index),
  }));

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  const renderFooter = (pageNumber: number) => (
    <g>
      <text
        x={innerX}
        y={footerY}
        fill={palette.mutedTextFill}
        fontFamily={palette.metaFont}
        fontSize={7.8}
        dominantBaseline="alphabetic"
      >
        {`${paper.shortLabel} (${widthPt} x ${heightPt} pt)`}
      </text>

      {showFreeWatermark ? (
        <text
          x={centerX}
          y={footerY}
          fill="#9CA3AF"
          fontFamily={palette.bodyFont}
          fontSize={8}
          fontWeight={400}
          letterSpacing={0.4}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          PrintReadyTool.com
        </text>
      ) : null}

      <text
        x={innerX + innerW}
        y={footerY}
        fill={palette.headingFill}
        fontFamily={palette.metaFont}
        fontSize={7.8}
        fontWeight={700}
        textAnchor="end"
        dominantBaseline="alphabetic"
      >
        {`Page ${pageNumber} of ${totalPages}`}
      </text>
    </g>
  );

  const renderWorksheetHeader = (
    badgeLabel: string,
    instruction: string,
    includeStudentMeta: boolean
  ): { element: React.ReactNode; bodyStartY: number } => {
    const titleY = innerY + 26;
    const instructionY = titleY + 18;
    const metaY = instructionY + 22;
    const dividerY = includeStudentMeta ? metaY + 10 : instructionY + 12;

    const badgeW = Math.max(92, badgeLabel.length * 5.8 + 18);
    const badgeX = innerX + innerW - badgeW;
    const hasLeftAccent =
      themeId === 'classroom-bright' || themeId === 'sage-botanical';
    const titleStartX = hasLeftAccent ? innerX + 21 : innerX;
    const rightReserve = themeId === 'classroom-bright' ? 28 : 14;
    const maxTitleW = Math.max(180, badgeX - titleStartX - rightReserve);
    const titleSize = fitWordFontSize(
      displayTitle,
      maxTitleW,
      themeId === 'sage-botanical' ? 22 : 21,
      12.5,
      0.56
    );

    const element = (
      <g>
        {/* Theme-specific subtle header accent */}
        {themeId === 'classroom-bright' ? (
          <g>
            <rect
              x={innerX}
              y={innerY}
              width={innerW}
              height={4}
              rx={2}
              fill={palette.accentPrimary}
            />
            <VectorStar
              cx={innerX + 8}
              cy={titleY - 7}
              outerR={7.2}
              innerR={3.2}
              fill={palette.accentSecondary}
              stroke="#CA8A04"
              strokeWidth={0.55}
            />
            <VectorStar
              cx={badgeX - 14}
              cy={titleY - 7}
              outerR={5.2}
              innerR={2.3}
              fill={palette.accentTertiary}
            />
          </g>
        ) : themeId === 'sage-botanical' ? (
          <g>
            <VectorLeafSprig
              x={innerX + 8}
              y={titleY - 6}
              stemColor={palette.accentPrimary}
              leafColor={palette.accentSecondary}
              scale={0.95}
            />
          </g>
        ) : null}

        {/* Main Sheet Title */}
        <text
          x={titleStartX}
          y={titleY}
          fill={palette.headingFill}
          fontFamily={palette.titleFont}
          fontSize={titleSize}
          fontWeight={700}
          dominantBaseline="alphabetic"
        >
          {displayTitle}
        </text>

        {/* Right Activity Badge */}
        {themeId === 'boho-neutral' || themeId === 'sage-botanical' ? (
          <g>
            <rect
              x={badgeX}
              y={titleY - 15}
              width={badgeW}
              height={20}
              rx={themeId === 'boho-neutral' ? 10 : 4}
              fill={palette.badgeFill}
              stroke={palette.badgeStroke}
              strokeWidth={0.9}
            />
            <text
              x={badgeX + badgeW / 2}
              y={titleY - 2}
              fill={palette.badgeText}
              fontFamily={palette.bodyFont}
              fontSize={8.2}
              fontWeight={700}
              letterSpacing={0.5}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {badgeLabel}
            </text>
          </g>
        ) : themeId === 'classroom-bright' ? (
          <g>
            <rect
              x={badgeX}
              y={titleY - 15}
              width={badgeW}
              height={20}
              rx={6}
              fill={palette.badgeFill}
            />
            <text
              x={badgeX + badgeW / 2}
              y={titleY - 2}
              fill={palette.badgeText}
              fontFamily={palette.bodyFont}
              fontSize={8.2}
              fontWeight={700}
              letterSpacing={0.5}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {badgeLabel}
            </text>
          </g>
        ) : (
          <text
            x={innerX + innerW}
            y={titleY - 2}
            fill={palette.mutedTextFill}
            fontFamily={palette.metaFont}
            fontSize={8.2}
            fontWeight={700}
            letterSpacing={0.5}
            textAnchor="end"
            dominantBaseline="alphabetic"
          >
            {badgeLabel}
          </text>
        )}

        {/* Direction line */}
        <text
          x={innerX}
          y={instructionY}
          fill={palette.subtitleFill}
          fontFamily={palette.bodyFont}
          fontSize={9.8}
          fontWeight={400}
          dominantBaseline="alphabetic"
        >
          {instruction}
        </text>

        {/* Optional Student Name & Date line */}
        {includeStudentMeta ? (
          <g>
            <text
              x={innerX}
              y={metaY}
              fill={palette.headingFill}
              fontFamily={palette.bodyFont}
              fontSize={9.5}
              fontWeight={700}
              dominantBaseline="alphabetic"
            >
              Name:
            </text>
            <line
              x1={innerX + 36}
              y1={metaY + 1.5}
              x2={innerX + innerW * 0.63}
              y2={metaY + 1.5}
              stroke={palette.guideBase}
              strokeWidth={0.8}
            />

            <text
              x={innerX + innerW * 0.67}
              y={metaY}
              fill={palette.headingFill}
              fontFamily={palette.bodyFont}
              fontSize={9.5}
              fontWeight={700}
              dominantBaseline="alphabetic"
            >
              Date:
            </text>
            <line
              x1={innerX + innerW * 0.67 + 31}
              y1={metaY + 1.5}
              x2={innerX + innerW}
              y2={metaY + 1.5}
              stroke={palette.guideBase}
              strokeWidth={0.8}
            />
          </g>
        ) : null}

        {/* Clean separator rule */}
        <line
          x1={innerX}
          y1={dividerY}
          x2={innerX + innerW}
          y2={dividerY}
          stroke={palette.ruleStrong}
          strokeWidth={themeId === 'ink-saver' ? 0.9 : 1.15}
        />
        {themeId === 'sage-botanical' ? (
          <line
            x1={innerX}
            y1={dividerY + 3}
            x2={innerX + innerW}
            y2={dividerY + 3}
            stroke={palette.accentSecondary}
            strokeWidth={0.6}
          />
        ) : null}
      </g>
    );

    return { element, bodyStartY: dividerY + 12 };
  };

  const renderEmptyNotice = (topY: number) => {
    const boxY = topY + 24;
    const boxH = 88;
    return (
      <g>
        <rect
          x={innerX}
          y={boxY}
          width={innerW}
          height={boxH}
          rx={themeId === 'boho-neutral' ? 12 : 6}
          fill={palette.headerSurface}
          stroke={palette.ruleSoft}
          strokeWidth={1}
          strokeDasharray="4,4"
        />
        <text
          x={centerX}
          y={boxY + 38}
          fill={palette.headingFill}
          fontFamily={palette.titleFont}
          fontSize={13}
          fontWeight={700}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          Add spelling words to populate this sheet
        </text>
        <text
          x={centerX}
          y={boxY + 58}
          fill={palette.mutedTextFill}
          fontFamily={palette.bodyFont}
          fontSize={10}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          Enter 1 word per line (up to 16 words) in the left control panel.
        </text>
      </g>
    );
  };

  const renderRowNumber = (num: number, x: number, baselineY: number) => {
    if (themeId === 'boho-neutral') {
      return (
        <g>
          <rect
            x={x}
            y={baselineY - 11.5}
            width={18}
            height={15}
            rx={6}
            fill={palette.badgeFill}
            stroke={palette.badgeStroke}
            strokeWidth={0.7}
          />
          <text
            x={x + 9}
            y={baselineY - 1}
            fill={palette.badgeText}
            fontFamily={palette.bodyFont}
            fontSize={8.5}
            fontWeight={700}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {num}
          </text>
        </g>
      );
    }

    return (
      <text
        x={x + 14}
        y={baselineY}
        fill={
          themeId === 'classroom-bright' || themeId === 'sage-botanical'
            ? palette.accentPrimary
            : palette.mutedTextFill
        }
        fontFamily={palette.bodyFont}
        fontSize={9.5}
        fontWeight={700}
        textAnchor="end"
        dominantBaseline="alphabetic"
      >
        {`${num}.`}
      </text>
    );
  };

  const renderHandwritingLines = (
    x1: number,
    x2: number,
    topY: number,
    midY: number,
    baseY: number
  ) => (
    <g>
      <line x1={x1} y1={topY} x2={x2} y2={topY} stroke={palette.guideTop} strokeWidth={0.55} />
      <line
        x1={x1}
        y1={midY}
        x2={x2}
        y2={midY}
        stroke={palette.guideMid}
        strokeWidth={0.65}
        strokeDasharray="3,3"
      />
      <line x1={x1} y1={baseY} x2={x2} y2={baseY} stroke={palette.guideBase} strokeWidth={0.85} />
    </g>
  );

  const renderReadTraceWritePage = () => {
    const header = renderWorksheetHeader(
      'READ · TRACE · WRITE',
      'Read each word aloud, trace the light letters, then write the word neatly on the line.',
      showNameDate
    );

    if (words.length === 0) {
      return (
        <g>
          {header.element}
          {renderEmptyNotice(header.bodyStartY)}
        </g>
      );
    }

    const col1W = Math.round(innerW * 0.3);
    const col2W = Math.round(innerW * 0.35);
    const col3W = innerW - col1W - col2W;

    const col1X = innerX;
    const col2X = col1X + col1W;
    const col3X = col2X + col2W;

    const tableHeaderH = 24;
    const tableTopY = header.bodyStartY;
    const rowsStartY = tableTopY + tableHeaderH;
    const availRowsH = contentBottomY - rowsStartY;
    const rowH = Math.min(44, Math.floor((availRowsH / words.length) * 10) / 10);
    const tableEndY = rowsStartY + rowH * words.length;

    const readTextOffset = themeId === 'boho-neutral' ? 28 : 24;
    const readMaxW = col1W - readTextOffset - 10;
    const traceLinePad = 10;
    const traceMaxW = col2W - traceLinePad * 2 - 4;

    return (
      <g>
        {header.element}

        {/* Column Header Band */}
        <rect
          x={innerX}
          y={tableTopY}
          width={innerW}
          height={tableHeaderH}
          rx={themeId === 'boho-neutral' ? 6 : 3}
          fill={palette.headerSurface}
        />
        <text
          x={col1X + 10}
          y={tableTopY + 15.5}
          fill={palette.headingFill}
          fontFamily={palette.bodyFont}
          fontSize={9.5}
          fontWeight={700}
          dominantBaseline="alphabetic"
        >
          Read
        </text>
        <text
          x={col2X + traceLinePad}
          y={tableTopY + 15.5}
          fill={palette.headingFill}
          fontFamily={palette.bodyFont}
          fontSize={9.5}
          fontWeight={700}
          dominantBaseline="alphabetic"
        >
          Trace
        </text>
        <text
          x={col3X + traceLinePad}
          y={tableTopY + 15.5}
          fill={palette.headingFill}
          fontFamily={palette.bodyFont}
          fontSize={9.5}
          fontWeight={700}
          dominantBaseline="alphabetic"
        >
          Write
        </text>
        <line
          x1={innerX}
          y1={rowsStartY}
          x2={innerX + innerW}
          y2={rowsStartY}
          stroke={palette.ruleSoft}
          strokeWidth={0.9}
        />

        {/* Subtle vertical column dividers */}
        <line
          x1={col2X}
          y1={tableTopY + 4}
          x2={col2X}
          y2={tableEndY}
          stroke={palette.ruleSoft}
          strokeWidth={0.75}
        />
        <line
          x1={col3X}
          y1={tableTopY + 4}
          x2={col3X}
          y2={tableEndY}
          stroke={palette.ruleSoft}
          strokeWidth={0.75}
        />

        {/* Word Rows */}
        {words.map((word, idx) => {
          const rowY = rowsStartY + idx * rowH;
          const guideH = Math.min(18.5, Math.max(13.5, rowH * 0.48));
          const baselineY = Math.round((rowY + rowH * 0.72) * 10) / 10;
          const topLineY = Math.round((baselineY - guideH) * 10) / 10;
          const midLineY = Math.round((baselineY - guideH * 0.5) * 10) / 10;

          const maxWordFont = Math.min(15.5, guideH * 0.86);
          const readFontSize = fitWordFontSize(word, readMaxW, maxWordFont, 9.2, 0.55);
          const traceFontSize = fitWordFontSize(word, traceMaxW, maxWordFont, 9.2, 0.57, 0.4);

          return (
            <g key={`rtw-${idx}`}>
              {/* Col 1: Read */}
              {renderRowNumber(idx + 1, col1X + 4, baselineY)}
              <text
                x={col1X + readTextOffset}
                y={baselineY}
                fill={palette.wordFill}
                fontFamily={palette.bodyFont}
                fontSize={readFontSize}
                fontWeight={700}
                dominantBaseline="alphabetic"
              >
                {word}
              </text>

              {/* Col 2: Trace (handwriting lines + light gray trace text) */}
              {renderHandwritingLines(
                col2X + traceLinePad,
                col3X - traceLinePad,
                topLineY,
                midLineY,
                baselineY
              )}
              <text
                x={col2X + traceLinePad + 2}
                y={baselineY - 0.6}
                fill={palette.traceFill}
                fontFamily={palette.bodyFont}
                fontSize={traceFontSize}
                fontWeight={400}
                letterSpacing={0.4}
                dominantBaseline="alphabetic"
              >
                {word}
              </text>

              {/* Col 3: Write (blank primary handwriting lines) */}
              {renderHandwritingLines(
                col3X + traceLinePad,
                innerX + innerW - traceLinePad,
                topLineY,
                midLineY,
                baselineY
              )}

              {/* Subtle row divider */}
              {idx < words.length - 1 ? (
                <line
                  x1={innerX}
                  y1={rowY + rowH}
                  x2={innerX + innerW}
                  y2={rowY + rowH}
                  stroke={palette.ruleSoft}
                  strokeWidth={0.55}
                />
              ) : null}
            </g>
          );
        })}
      </g>
    );
  };

  const renderWordScramblePage = () => {
    const header = renderWorksheetHeader(
      'WORD SCRAMBLE',
      'Unscramble the letters on the left and write the correct spelling word on the line.',
      showNameDate
    );

    if (scrambledPairs.length === 0) {
      return (
        <g>
          {header.element}
          {renderEmptyNotice(header.bodyStartY)}
        </g>
      );
    }

    const tableHeaderH = 22;
    const tableTopY = header.bodyStartY;
    const rowsStartY = tableTopY + tableHeaderH;
    const availRowsH = contentBottomY - rowsStartY;
    const rowH = Math.min(44, Math.floor((availRowsH / scrambledPairs.length) * 10) / 10);

    const leftZoneW = Math.round(innerW * 0.44);
    const writeStartX = innerX + leftZoneW + 18;
    const writeEndX = innerX + innerW - 6;
    const scrambleTextX = innerX + (themeId === 'boho-neutral' ? 30 : 26);
    const scrambleMaxW = leftZoneW - (scrambleTextX - innerX) - 8;

    return (
      <g>
        {header.element}

        {/* Column Header Labels */}
        <rect
          x={innerX}
          y={tableTopY}
          width={innerW}
          height={tableHeaderH}
          rx={themeId === 'boho-neutral' ? 6 : 3}
          fill={palette.headerSurface}
        />
        <text
          x={innerX + 10}
          y={tableTopY + 14.5}
          fill={palette.headingFill}
          fontFamily={palette.bodyFont}
          fontSize={9.2}
          fontWeight={700}
          dominantBaseline="alphabetic"
        >
          Scrambled Letters
        </text>
        <text
          x={writeStartX}
          y={tableTopY + 14.5}
          fill={palette.headingFill}
          fontFamily={palette.bodyFont}
          fontSize={9.2}
          fontWeight={700}
          dominantBaseline="alphabetic"
        >
          Correct Spelling Word
        </text>

        {scrambledPairs.map((item, idx) => {
          const rowY = rowsStartY + idx * rowH;
          const guideH = Math.min(18, Math.max(13, rowH * 0.46));
          const baselineY = Math.round((rowY + rowH * 0.72) * 10) / 10;
          const topLineY = Math.round((baselineY - guideH) * 10) / 10;
          const midLineY = Math.round((baselineY - guideH * 0.5) * 10) / 10;
          const scrambleFontSize = fitWordFontSize(
            item.scrambled,
            scrambleMaxW,
            Math.min(15.5, guideH * 0.88),
            9.5,
            0.58,
            1.2
          );

          return (
            <g key={`scr-${idx}`}>
              {renderRowNumber(item.index, innerX + 4, baselineY)}

              <text
                x={scrambleTextX}
                y={baselineY}
                fill={palette.wordFill}
                fontFamily={palette.bodyFont}
                fontSize={scrambleFontSize}
                fontWeight={700}
                letterSpacing={1.2}
                dominantBaseline="alphabetic"
              >
                {item.scrambled}
              </text>

              {renderHandwritingLines(
                writeStartX,
                writeEndX,
                topLineY,
                midLineY,
                baselineY
              )}

              {idx < scrambledPairs.length - 1 ? (
                <line
                  x1={innerX}
                  y1={rowY + rowH}
                  x2={innerX + innerW}
                  y2={rowY + rowH}
                  stroke={palette.ruleSoft}
                  strokeWidth={0.5}
                />
              ) : null}
            </g>
          );
        })}
      </g>
    );
  };

  const renderAnswerKeyPage = () => {
    const header = renderWorksheetHeader(
      'ANSWER KEY',
      'Teacher & parent grading reference for the Word Scramble worksheet.',
      false
    );

    const useTwoCols = scrambledPairs.length > 8;
    const splitIndex = useTwoCols ? Math.ceil(scrambledPairs.length / 2) : scrambledPairs.length;
    const leftItems = scrambledPairs.slice(0, splitIndex);
    const rightItems = useTwoCols ? scrambledPairs.slice(splitIndex) : [];

    const colGap = 24;
    const colW = useTwoCols ? (innerW - colGap) / 2 : innerW;
    const rowCount = Math.max(1, leftItems.length);
    const startY = header.bodyStartY + 12;
    const rowH = Math.min(42, Math.floor(((contentBottomY - startY) / rowCount) * 10) / 10);

    const renderAnswerColumn = (
      items: typeof scrambledPairs,
      colStartX: number
    ) => {
      const scrambledX = colStartX + (themeId === 'boho-neutral' ? 28 : 24);
      const arrowX = colStartX + colW * 0.5;
      const answerX = arrowX + 20;
      const scrambledMaxW = arrowX - scrambledX - 8;
      const answerMaxW = colStartX + colW - answerX - 6;

      return items.map((item, idx) => {
        const rowY = startY + idx * rowH;
        const baselineY = Math.round((rowY + rowH * 0.64) * 10) / 10;
        const scrambledFont = fitWordFontSize(item.scrambled, scrambledMaxW, 12.5, 8.8, 0.58, 0.6);
        const answerFont = fitWordFontSize(item.original, answerMaxW, 13.5, 9.2, 0.56);

        return (
          <g key={`ak-${item.index}`}>
            {renderRowNumber(item.index, colStartX + 2, baselineY)}

            <text
              x={scrambledX}
              y={baselineY}
              fill={palette.mutedTextFill}
              fontFamily={palette.bodyFont}
              fontSize={scrambledFont}
              fontWeight={400}
              letterSpacing={0.6}
              dominantBaseline="alphabetic"
            >
              {item.scrambled}
            </text>

            <VectorArrowRight
              x={arrowX}
              y={baselineY - 3.5}
              length={13}
              stroke={palette.accentPrimary}
            />

            <text
              x={answerX}
              y={baselineY}
              fill={palette.headingFill}
              fontFamily={palette.bodyFont}
              fontSize={answerFont}
              fontWeight={700}
              dominantBaseline="alphabetic"
            >
              {item.original}
            </text>

            {idx < items.length - 1 ? (
              <line
                x1={colStartX}
                y1={rowY + rowH}
                x2={colStartX + colW}
                y2={rowY + rowH}
                stroke={palette.ruleSoft}
                strokeWidth={0.55}
              />
            ) : null}
          </g>
        );
      });
    };

    return (
      <g>
        {header.element}
        {renderAnswerColumn(leftItems, innerX)}
        {useTwoCols ? (
          <>
            <line
              x1={innerX + colW + colGap / 2}
              y1={startY}
              x2={innerX + colW + colGap / 2}
              y2={startY + rowCount * rowH}
              stroke={palette.ruleSoft}
              strokeWidth={0.8}
            />
            {renderAnswerColumn(rightItems, innerX + colW + colGap)}
          </>
        ) : null}
      </g>
    );
  };

  const renderFlashcardPage = (flashcardPageIndex: number) => {
    const chunk = flashcardChunks[flashcardPageIndex] ?? [];
    const startNumber = flashcardPageIndex * FLASHCARDS_PER_PAGE + 1;

    const hasLeftAccent =
      themeId === 'classroom-bright' || themeId === 'sage-botanical';
    const flashcardTitleX = hasLeftAccent ? innerX + 16 : innerX;
    const flashcardMaxTitleW = Math.max(
      180,
      innerX + innerW - 126 - flashcardTitleX
    );
    const headerTitleSize = fitWordFontSize(
      displayTitle,
      flashcardMaxTitleW,
      themeId === 'sage-botanical' ? 16.5 : 15.5,
      10.5,
      0.56
    );
    const headerTextY = innerY + 18;
    const gridX = innerX + 7;
    const gridY = innerY + 38;
    const gridW = innerW - 14;
    const gridH = contentBottomY - gridY - 8;

    const cols = 2;
    const rows = 4;
    const cardW = gridW / cols;
    const cardH = gridH / rows;
    const cardFooterTitle = clampText(title || 'Week 12 Spelling Words', 34);

    return (
      <g>
        {/* Compact Flashcard Sheet Top Bar */}
        {themeId === 'classroom-bright' ? (
          <VectorStar
            cx={innerX + 6}
            cy={headerTextY - 5}
            outerR={5.6}
            innerR={2.5}
            fill={palette.accentSecondary}
            stroke="#CA8A04"
            strokeWidth={0.5}
          />
        ) : themeId === 'sage-botanical' ? (
          <VectorLeafSprig
            x={innerX + 6}
            y={headerTextY - 5}
            stemColor={palette.accentPrimary}
            leafColor={palette.accentSecondary}
            scale={0.8}
          />
        ) : null}

        <text
          x={flashcardTitleX}
          y={headerTextY}
          fill={palette.headingFill}
          fontFamily={palette.titleFont}
          fontSize={headerTitleSize}
          fontWeight={700}
          dominantBaseline="alphabetic"
        >
          {displayTitle}
        </text>

        <g>
          <VectorScissors
            x={innerX + innerW - 110}
            y={headerTextY - 3.5}
            rotation={0}
            stroke={palette.scissorStroke}
            scale={0.85}
          />
          <text
            x={innerX + innerW}
            y={headerTextY}
            fill={palette.mutedTextFill}
            fontFamily={palette.bodyFont}
            fontSize={8.8}
            fontWeight={400}
            textAnchor="end"
            dominantBaseline="alphabetic"
          >
            Cut along dashed lines
          </text>
        </g>

        {/* Card Interiors (2x4 Grid) */}
        {Array.from({ length: FLASHCARDS_PER_PAGE }, (_, slotIdx) => {
          const col = slotIdx % cols;
          const row = Math.floor(slotIdx / cols);
          const cardX = gridX + col * cardW;
          const cardY = gridY + row * cardH;
          const word = chunk[slotIdx];
          const cardNumber = startNumber + slotIdx;
          const cardCenterX = cardX + cardW / 2;
          const cardCenterY = cardY + cardH / 2;

          return (
            <g key={`fc-${flashcardPageIndex}-${slotIdx}`}>
              {/* Subtle theme-specific inner card styling */}
              {themeId === 'boho-neutral' ? (
                <rect
                  x={cardX + 10}
                  y={cardY + 10}
                  width={cardW - 20}
                  height={cardH - 20}
                  rx={10}
                  fill="#FFFFFF"
                  stroke={palette.cardInnerBorder ?? '#D6C5B3'}
                  strokeWidth={1}
                />
              ) : themeId === 'classroom-bright' ? (
                <g>
                  <rect
                    x={cardX + 10}
                    y={cardY + 10}
                    width={cardW - 20}
                    height={cardH - 20}
                    rx={8}
                    fill="#FFFFFF"
                    stroke={palette.cardInnerBorder ?? '#DBEAFE'}
                    strokeWidth={0.95}
                  />
                  <rect
                    x={cardX + 10}
                    y={cardY + 10}
                    width={cardW - 20}
                    height={4}
                    rx={2}
                    fill={
                      slotIdx % 3 === 0
                        ? palette.accentPrimary
                        : slotIdx % 3 === 1
                          ? palette.accentSecondary
                          : palette.accentTertiary
                    }
                  />
                  <VectorStar
                    cx={cardX + cardW - 22}
                    cy={cardY + 26}
                    outerR={5.4}
                    innerR={2.4}
                    fill={palette.accentSecondary}
                    stroke="#CA8A04"
                    strokeWidth={0.45}
                  />
                </g>
              ) : themeId === 'sage-botanical' ? (
                <g>
                  <rect
                    x={cardX + 10}
                    y={cardY + 10}
                    width={cardW - 20}
                    height={cardH - 20}
                    rx={6}
                    fill="#FFFFFF"
                    stroke={palette.cardInnerBorder ?? '#C7DACF'}
                    strokeWidth={1}
                  />
                  <VectorLeafSprig
                    x={cardX + cardW - 24}
                    y={cardY + 24}
                    stemColor={palette.accentPrimary}
                    leafColor={palette.accentSecondary}
                    scale={0.78}
                  />
                </g>
              ) : null}

              {word ? (
                <g>
                  {/* Subtle Card Number */}
                  {themeId === 'boho-neutral' ? (
                    <g>
                      <rect
                        x={cardX + 18}
                        y={cardY + 18}
                        width={26}
                        height={15}
                        rx={7.5}
                        fill={palette.badgeFill}
                        stroke={palette.badgeStroke}
                        strokeWidth={0.7}
                      />
                      <text
                        x={cardX + 31}
                        y={cardY + 28.2}
                        fill={palette.badgeText}
                        fontFamily={palette.bodyFont}
                        fontSize={8.2}
                        fontWeight={700}
                        textAnchor="middle"
                        dominantBaseline="alphabetic"
                      >
                        {`#${cardNumber}`}
                      </text>
                    </g>
                  ) : (
                    <text
                      x={cardX + 18}
                      y={cardY + 28}
                      fill={
                        themeId === 'classroom-bright' || themeId === 'sage-botanical'
                          ? palette.accentPrimary
                          : palette.mutedTextFill
                      }
                      fontFamily={palette.metaFont}
                      fontSize={8.5}
                      fontWeight={700}
                      dominantBaseline="alphabetic"
                    >
                      {`#${cardNumber}`}
                    </text>
                  )}

                  {/* Centered High-Legibility Spelling Word */}
                  <text
                    x={cardCenterX}
                    y={cardCenterY + 7}
                    fill={palette.wordFill}
                    fontFamily={palette.bodyFont}
                    fontSize={fitWordFontSize(word, cardW - 44, 27, 13, 0.58)}
                    fontWeight={700}
                    textAnchor="middle"
                    dominantBaseline="alphabetic"
                  >
                    {word}
                  </text>

                  {/* Compact Title Footer */}
                  <text
                    x={cardCenterX}
                    y={cardY + cardH - 18}
                    fill={palette.mutedTextFill}
                    fontFamily={palette.bodyFont}
                    fontSize={7.8}
                    fontWeight={400}
                    textAnchor="middle"
                    dominantBaseline="alphabetic"
                  >
                    {cardFooterTitle}
                  </text>
                </g>
              ) : (
                /* Ready-to-write blank bonus flashcard slot */
                <g>
                  <line
                    x1={cardX + 32}
                    y1={cardCenterY + 12}
                    x2={cardX + cardW - 32}
                    y2={cardCenterY + 12}
                    stroke={palette.guideMid}
                    strokeWidth={0.75}
                    strokeDasharray="3,3"
                  />
                  <text
                    x={cardCenterX}
                    y={cardY + cardH - 18}
                    fill={palette.mutedTextFill}
                    fontFamily={palette.bodyFont}
                    fontSize={7.6}
                    textAnchor="middle"
                    dominantBaseline="alphabetic"
                  >
                    Bonus Word
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Shared Dashed Cut Grid Lines (strokeDasharray="5,4") */}
        <rect
          x={gridX}
          y={gridY}
          width={gridW}
          height={gridH}
          fill="none"
          stroke={palette.cutStroke}
          strokeWidth={0.95}
          strokeDasharray="5,4"
        />

        {/* Interior Vertical Center Cut Line */}
        <line
          x1={gridX + cardW}
          y1={gridY}
          x2={gridX + cardW}
          y2={gridY + gridH}
          stroke={palette.cutStroke}
          strokeWidth={0.95}
          strokeDasharray="5,4"
        />

        {/* Interior Horizontal Cut Lines */}
        {[1, 2, 3].map((rowIdx) => {
          const lineY = Math.round((gridY + rowIdx * cardH) * 100) / 100;
          return (
            <line
              key={`hcut-${rowIdx}`}
              x1={gridX}
              y1={lineY}
              x2={gridX + gridW}
              y2={lineY}
              stroke={palette.cutStroke}
              strokeWidth={0.95}
              strokeDasharray="5,4"
            />
          );
        })}

        {/* Vector Scissor Icons Along Outer Border Cut Entry Points */}
        <VectorScissors
          x={gridX + cardW}
          y={gridY}
          rotation={90}
          stroke={palette.scissorStroke}
          scale={0.9}
        />
        <VectorScissors
          x={gridX + cardW}
          y={gridY + gridH}
          rotation={-90}
          stroke={palette.scissorStroke}
          scale={0.9}
        />
        {[1, 2, 3].map((rowIdx) => {
          const lineY = Math.round((gridY + rowIdx * cardH) * 100) / 100;
          return (
            <g key={`sc-${rowIdx}`}>
              <VectorScissors
                x={gridX}
                y={lineY}
                rotation={0}
                stroke={palette.scissorStroke}
                scale={0.9}
              />
              <VectorScissors
                x={gridX + gridW}
                y={lineY}
                rotation={180}
                stroke={palette.scissorStroke}
                scale={0.9}
              />
            </g>
          );
        })}
      </g>
    );
  };

  return (
    <>
      {pages.map((pageDesc, pageIndex) => {
        const pageNumber = pageIndex + 1;
        const pageLabel =
          pageDesc.kind === 'answer-key'
            ? `${displayTitle} Answer Key`
            : pageDesc.kind === 'flashcards'
              ? `${displayTitle} Flashcards`
              : displayTitle;

        return (
          <div
            key={`${paper.id}-${mode}-${pageDesc.kind}-${pageIndex}`}
            className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
          >
            <svg
              ref={(el) => onRegisterSvg(pageIndex, el)}
              xmlns="http://www.w3.org/2000/svg"
              width={widthPt}
              height={heightPt}
              viewBox={`0 0 ${widthPt} ${heightPt}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto block"
              role="img"
              aria-label={`${pageLabel} - Page ${pageNumber} of ${totalPages}`}
            >
              {/* Full-bleed flat paper background */}
              <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

              {/* Page body */}
              {pageDesc.kind === 'read-trace-write'
                ? renderReadTraceWritePage()
                : pageDesc.kind === 'word-scramble'
                  ? renderWordScramblePage()
                  : pageDesc.kind === 'answer-key'
                    ? renderAnswerKeyPage()
                    : renderFlashcardPage(pageDesc.flashcardPageIndex ?? 0)}

              {/* Footer metadata & conditional free-tier centered watermark */}
              {renderFooter(pageNumber)}
            </svg>
          </div>
        );
      })}
    </>
  );
}
