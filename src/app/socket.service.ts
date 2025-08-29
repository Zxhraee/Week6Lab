import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable } from 'rxjs';

//Type definition for chat message
export interface ChatMessage {
  id: string;
  name: string;
  text: string;
  ts: number;
}

@Injectable({ providedIn: 'root' })
export class SocketService {
  //Create socket to hold connection to server
  private socket!: Socket;

  constructor() {
    //Connect socket to node server
    this.socket = io('http://localhost:3000', {
      transports: ['websocket', 'polling'],
    });
  }

  //Send message to server
  sendMessage(text: string): void {
    this.socket.emit('chatMessage', text);
  }

  //Send message from server to listener
  onMessage(): Observable<ChatMessage> {
    return new Observable<ChatMessage>((observer) => {
      const handler = (data: ChatMessage) => observer.next(data);
      this.socket.on('chatMessage', handler);
      return () => this.socket.off('chatMessage', handler);
    });
  }
}
