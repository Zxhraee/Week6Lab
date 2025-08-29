import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SocketService, ChatMessage } from '../socket.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css'],
})
export class ChatComponent implements OnInit, OnDestroy {
  //Create variables, strings lists to store data
  name: string = localStorage.getItem('chatName') ?? '';
  message = '';
  messages: ChatMessage[] = [];
  private sub?: Subscription;

  constructor(private sockets: SocketService) {}

//Listen for messages from server and add to list
  ngOnInit(): void {
    this.sub = this.sockets.onMessage().subscribe((m) => this.messages.push(m));
  }


//Unsubscribe upon leaving chat screen
  ngOnDestroy(): void {
    this.sub?.unsubscribe();
}

//Get user message and send to server
send(): void {
  const text = this.message.trim();
  if (!text) return;
  this.sockets.sendMessage(text);
  this.message = '';
}

//Return timestamp of each message
  trackByTs(_i: number, m: ChatMessage) {
    return m.ts;
  }
}
