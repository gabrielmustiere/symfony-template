import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['trigger', 'menu'];

    toggle() {
        this.menuTarget.classList.contains('hidden') ? this.open() : this.close();
    }

    open() {
        this.menuTarget.classList.remove('hidden');
        this.triggerTarget.setAttribute('aria-expanded', 'true');
    }

    close() {
        this.menuTarget.classList.add('hidden');
        this.triggerTarget.setAttribute('aria-expanded', 'false');
    }

    closeOnClickOutside({ target }) {
        if (!this.element.contains(target)) {
            this.close();
        }
    }
}
