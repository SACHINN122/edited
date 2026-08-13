import { beforeEach, describe, expect, it } from 'vitest';
import { VideoPortfolio } from '../main.js';

describe('Video Portfolio', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="lightbox"></div>
      <video id="lightboxVideo"></video>
      <div id="workGrid"></div>
    `;
    localStorage.clear();
  });

  describe('VideoPortfolio initialization', () => {
    it('should initialize without errors', () => {
      const portfolio = new VideoPortfolio();
      expect(portfolio).toBeTruthy();
    });
  });

  describe('Video data handling', () => {
    it('normalizes known and unknown categories', () => {
      const portfolio = new VideoPortfolio();
      expect(portfolio.normalizeCategory('Trading Reels')).toBe('trading-reel');
      expect(portfolio.normalizeCategory('unknown')).toBe('social-media');
    });

    it('ignores malformed custom video storage', () => {
      localStorage.setItem('editedframe_custom_videos_v1', '{not-json');
      const portfolio = new VideoPortfolio();
      expect(portfolio.getCustomVideos()).toEqual([]);
    });
  });
});
