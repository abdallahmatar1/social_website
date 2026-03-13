import { Component } from '@angular/core';
import { SideleftComponent } from './components/sideleft/sideleft.component';
import { FeedcontentComponent } from './components/feedcontent/feedcontent.component';
import { SiderightComponent } from './components/sideright/sideright.component';

@Component({
  selector: 'app-feed',
  imports: [SideleftComponent, FeedcontentComponent, SiderightComponent],
  templateUrl: './feed.component.html',
  styleUrl: './feed.component.css',
})
export class FeedComponent {}
