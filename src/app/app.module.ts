import { AppRoutingModule } from './app.route';

@NgModule({
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
  ],
  declarations: [
    AppComponent,
    ChatComponent
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
