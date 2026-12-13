import { FooterProps } from './Footer';
/**
 * Footer, variant="ocean" layout="stage": a scene above, the band of information below.
 * When the page ends, scene + band fill one screen from 768px (bounded by shares of the band's content width,
 * Footer.ocean.css); below 768px the scene is a share of the content width.
 * Measures, on the footer: --nf-footer-band (the band without its top room), --nf-footer-content (the band's content width)
 * and --nf-scene-unit (the scene's height, the length unit of the Effect).
 * --nf-rise (riseOnView): melted while out of view, formed once the scene's [data-nf-rise-target] (else the scene) is 60% in view.
 * Ignores compactLayout, density, wordmark and ambient.
 */
export declare function FooterOceanStage({ logo, description, groups, navigationLabel, copyright, credit, mark, scene, scenePlacement, effect, logoVisibility, linkHover, className, }: FooterProps): import('react').JSX.Element;
