import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['trigger', 'drawer'];

    toggle() {
        this.drawerTarget.classList.contains('-translate-x-full') ? this.open() : this.close();
    }

    open() {
        this.drawerTarget.classList.remove('-translate-x-full');
        this.triggerTarget.setAttribute('aria-expanded', 'true');
    }

    close() {
        this.drawerTarget.classList.add('-translate-x-full');
        this.triggerTarget.setAttribute('aria-expanded', 'false');
    }

    closeOnClickOutside({ target }) {
        if (!this.drawerTarget.contains(target) && !this.triggerTarget.contains(target)) {
            this.close();
        }
    }
}
