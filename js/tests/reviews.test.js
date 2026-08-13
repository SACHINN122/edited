import { beforeEach, describe, expect, it } from 'vitest';
import { ReviewSystem } from '../reviews.js';

describe('Review System', () => {
  beforeEach(() => {
    document.body.innerHTML = '<input id="rating"><div class="star-rating"><button class="star"></button><button class="star"></button></div>';
    window.firebaseDb = {};
  });

  describe('ReviewSystem initialization', () => {
    it('should initialize without errors', () => {
      const system = new ReviewSystem();
      expect(typeof system).toBe('object');
    });
  });

  describe('Review behavior', () => {
    it('updates the selected rating and the form input', () => {
      const system = new ReviewSystem();
      system.setRating(2);
      expect(system.selectedRating).toBe(2);
      expect(document.getElementById('rating').value).toBe('2');
      expect(document.querySelectorAll('.star.active')).toHaveLength(2);
    });
  });
});
