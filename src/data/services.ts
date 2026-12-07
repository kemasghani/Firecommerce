import type { ImageMetadata } from 'astro';
/**
 * Service and landing pages (/cro-services, /shopify-cro-agency, ...).
 *
 * The interface is one type: `ServicePage`. A page is SEO meta plus an ordered list of `Block`s.
 * `<ServicePage page={...} />` (src/components/services/ServicePage.astro) renders the whole route,
 * so each route file is a one-liner and every page shares the same section implementations.
 *
 * Text conventions (rendered by `fmt()` in src/components/services/fmt.ts):
 *   `**bold**`, `_italic_`, and `==highlight==` (the tan marker the original puts on key phrases).
 */
import type { Link } from './site';
import type { Faq } from './home';

export type { Link, Faq };

/** Section background. `plain` = page bg, `soft` = lighter cream, `tan` = warm panel, `dark` = brand navy. */
export type Tone = 'plain' | 'soft' | 'tan' | 'dark';

/** Inline text link shown under CTAs: "Not ready for a program? Start with a CRO audit →". */
export interface Aside {
  text?: string;
  link: Link;
}

export interface Quote {
  quote: string;
  name: string;
  role: string;
  brand?: string;
  result?: string;
}

/** A CSS placeholder image (see ui/Media.astro). */
export interface Figure {
  label: string;
  ratio: string;
  /** A screenshot of one of our redesigns (src/data/work.ts); without it the figure is a placeholder. */
  shot?: ImageMetadata;
  /** object-position for the shot; defaults to the top of the page. */
  position?: string;
  variant?: 'photo' | 'screen';
  tone?: 'light' | 'dark';
}

export interface Metric {
  value: string;
  unit?: string;
  label: string;
  brand?: string;
}

export interface Card {
  /** Small caps label above the title, e.g. "Weeks 1–2". */
  label?: string;
  title?: string;
  body?: string;
  list?: string[];
  /** Stacked result figures, each optionally linking to a case study. */
  stats?: { value: string; label: string; href?: string }[];
  /** Leading marker. `cross` for pain points, numbers are added automatically by `style: 'numbered'`. */
  marker?: 'cross' | 'check' | 'search' | 'trend' | 'cart';
  href?: string;
}

export interface Point {
  title: string;
  body: string;
}

interface BlockBase {
  /** Anchor id for in-page links (e.g. the hero CTA jumping to the form). */
  id?: string;
  tone?: Tone;
}

export interface HeroBlock extends BlockBase {
  kind: 'hero';
  eyebrow?: string;
  title: string;
  /** First paragraph, rendered larger. Supports `**bold**`. */
  lead?: string;
  body?: string[];
  primary: Link;
  /** Rendered as a text link next to the primary button. */
  secondary?: Link;
  note?: string;
  figure?: Figure;
}

export interface MetricsBlock extends BlockBase {
  kind: 'metrics';
  items: Metric[];
}

export interface LogosBlock extends BlockBase {
  kind: 'logos';
  heading?: string;
  logos?: string[];
  limit?: number;
}

export interface QuotesBlock extends BlockBase {
  kind: 'quotes';
  heading?: string;
  body?: string;
  /** One large quote above the grid. */
  featured?: Quote;
  items: Quote[];
  aside?: Aside;
}

export interface TestimonialsBlock extends BlockBase {
  kind: 'testimonials';
  heading?: string;
  items?: Quote[];
}

/** Right-hand side of a split section. */
export type SplitFigure =
  | ({ type: 'media' } & Figure)
  | { type: 'list'; title?: string; marker: 'question' | 'check' | 'quote'; items: string[] }
  | { type: 'venn' }
  | {
      type: 'table';
      title: string;
      body?: string;
      columns: string[];
      rows: { cells: string[]; tag?: string }[];
      note?: string;
    };

export interface SplitBlock extends BlockBase {
  kind: 'split';
  eyebrow?: string;
  title: string;
  lead?: string;
  body?: string[];
  bullets?: string[];
  points?: Point[];
  quote?: Quote;
  cta?: Link;
  aside?: Aside;
  figure?: SplitFigure;
  /** Figure on the left. */
  reverse?: boolean;
  /** Wrap the whole section in a rounded tan panel. */
  panel?: boolean;
  /** Centered paragraphs under the split. */
  after?: string[];
}

export interface CardsBlock extends BlockBase {
  kind: 'cards';
  eyebrow?: string;
  title: string;
  body?: string;
  /** Put the heading in a left column next to the cards instead of above them. */
  headingSide?: boolean;
  items: Card[];
  columns?: 2 | 3 | 4;
  style?: 'card' | 'numbered' | 'divided' | 'plain' | 'timeline';
  cta?: Link;
  aside?: Aside;
}

export interface Pillar {
  title: string;
  tag?: string;
  intro?: string;
  points?: string[];
  outro?: string;
}

export interface PillarsBlock extends BlockBase {
  kind: 'pillars';
  eyebrow?: string;
  title: string;
  body?: string;
  items: Pillar[];
  cta?: Link;
}

export interface AccordionBlock extends BlockBase {
  kind: 'accordion';
  title?: string;
  body?: string;
  items: Point[];
  numbered?: boolean;
  figure?: Figure;
  reverse?: boolean;
  cta?: Link;
}

export interface GalleryBlock extends BlockBase {
  kind: 'gallery';
  title?: string;
  body?: string;
  /** `image` is a screenshot of our redesign; `href` opens its case study. */
  items: { brand: string; title: string; result?: string; image?: ImageMetadata; href?: string }[];
}

export interface CaseItem {
  brand: string;
  title: string;
  body?: string[];
  metric?: Metric;
  highlights?: string[];
  callouts?: string[];
  quote?: Quote;
  href?: string;
  linkLabel?: string;
  /** Main screenshot (showcase, quotes panel). */
  image?: ImageMetadata;
  /** One crop per callout: the same full-page screenshot at a different scroll depth. */
  thumbs?: { src: ImageMetadata; position: string }[];
}

export interface CasesBlock extends BlockBase {
  kind: 'cases';
  title: string;
  body?: string;
  style: 'rows' | 'showcase' | 'quotes';
  items: CaseItem[];
}

export interface FitBlock extends BlockBase {
  kind: 'fit';
  title: string;
  body?: string;
  quote?: Quote;
  triggersTitle?: string;
  triggers?: string[];
  yes: { title: string; items: string[] };
  no: { title: string; items: string[] };
  aside?: Aside;
}

export interface TableBlock extends BlockBase {
  kind: 'table';
  title: string;
  body?: string;
  columns: string[];
  rows: { label: string; cells: string[] }[];
  /** Index of the row to emphasise (our own offer). */
  highlight?: number;
  /** Transpose on wide screens: options become columns. */
  orientation?: 'rows' | 'columns';
}

export interface PricingBlock extends BlockBase {
  kind: 'pricing';
  title: string;
  body?: string[];
  name?: string;
  price: string;
  includesTitle?: string;
  includes: string[];
  bestFor?: string[];
  cta: Link;
  aside?: Aside;
  style: 'split' | 'card';
}

export interface VersusSide {
  title: string;
  subtitle: string;
  groups: { title: string; items: string[] }[];
}

export interface VersusBlock extends BlockBase {
  kind: 'versus';
  title: string;
  body?: string;
  ours: VersusSide;
  theirs: VersusSide & { skipped?: { title: string; items: string[] } };
}

export interface RoiBlock extends BlockBase {
  kind: 'roi';
  title: string;
  body?: string;
  cta: Link;
  secondary: Link;
}

export interface FormBlock extends BlockBase {
  kind: 'form';
  title: string;
  body?: string;
  asideTitle: string;
  asideBody: string;
  submitLabel: string;
}

export interface FaqBlock extends BlockBase {
  kind: 'faq';
  title: string;
  body?: string;
  cta: Link;
  asides?: Aside[];
  items: Faq[];
}

export interface CtaBlock extends BlockBase {
  kind: 'cta';
  title: string;
  body?: string;
  cta: Link;
  secondary?: Link;
}

/** The shared homepage CTA band (checklist + heading + button). */
export interface CtaBandBlock extends BlockBase {
  kind: 'ctaBand';
  title?: string;
  body?: string;
  checklist?: string[];
  cta?: Link;
}

export interface ProseBlock extends BlockBase {
  kind: 'prose';
  sections: { title: string; as?: 'h1' | 'h2'; body?: string[]; list?: string[]; ordered?: boolean; after?: string[] }[];
  price?: string;
  cta?: Link;
  note?: string;
}

export type Block =
  | HeroBlock
  | MetricsBlock
  | LogosBlock
  | QuotesBlock
  | TestimonialsBlock
  | SplitBlock
  | CardsBlock
  | PillarsBlock
  | AccordionBlock
  | GalleryBlock
  | CasesBlock
  | FitBlock
  | TableBlock
  | PricingBlock
  | VersusBlock
  | RoiBlock
  | FormBlock
  | FaqBlock
  | CtaBlock
  | CtaBandBlock
  | ProseBlock;

export interface ServicePage {
  /** Route path, e.g. "/cro-services". Used for breadcrumbs and Service JSON-LD. */
  path: string;
  /** Short name for breadcrumbs and the Service schema. */
  name: string;
  title: string;
  description: string;
  blocks: Block[];
}

export { workHref } from './services-shared';
export { croServices } from './services-cro';
export { shopifyCroAgency } from './services-shopify';
export { landingPageOptimization } from './services-lpo';
export { ecommerceWebsiteRedesign } from './services-redesign';
export { croAudit } from './services-audit';
export { landingPageTeardowns } from './services-teardowns';
