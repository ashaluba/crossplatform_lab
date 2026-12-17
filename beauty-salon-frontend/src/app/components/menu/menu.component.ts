import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { resources } from '../../config/navigation.config';

@Component({
    selector: 'app-menu',
    standalone: true,
    imports: [CommonModule, RouterLink, RouterLinkActive],
    templateUrl: './menu.component.html',
    styleUrl: './menu.component.css'
})
export class MenuComponent {
    auth = inject(AuthService);

    private get available() {
        return resources.filter(r => !r.roles || (this.auth.role !== undefined && r.roles.includes(this.auth.role)));
    }

    get mainLinks() {
        return this.available.filter(r => !r.report);
    }

    get reportLinks() {
        return this.available.filter(r => r.report);
    }
}
