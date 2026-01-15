import { Component, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { ChatbotService } from '@app/_services/chatbot.service';
import { AccountService } from '@app/_services';
import { first } from 'rxjs/operators';

@Component({
  selector: 'app-chatbot-widget',
  templateUrl: './chatbot-widget.component.html',
  styleUrls: ['./chatbot-widget.component.less']
})
export class ChatbotWidgetComponent implements AfterViewChecked {
  @ViewChild('scrollMe') private myScrollContainer!: ElementRef;
  
  isOpen = false;
  isLoading = false;
  userInput = '';
  messages: { text: string; from: 'user' | 'bot' }[] = [
    { text: 'I am FeenixBot. I have risen to answer your questions.', from: 'bot' }
  ];

  // Only show if user is logged in
  account = this.accountService.accountValue;

  constructor(
    private chatbotService: ChatbotService,
    private accountService: AccountService
  ) {
    // Update account status on changes
    this.accountService.account.subscribe(x => this.account = x);
  }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  scrollToBottom(): void {
    try {
      this.myScrollContainer.nativeElement.scrollTop = this.myScrollContainer.nativeElement.scrollHeight;
    } catch (err) { }
  }

  toggleChat() {
    this.isOpen = !this.isOpen;
  }

  sendMessage() {
    if (!this.userInput.trim()) return;

    const msg = this.userInput.trim();
    // Add user message to UI
    this.messages.push({ text: msg, from: 'user' });
    this.userInput = '';
    this.isLoading = true;

    // Send to backend
    this.chatbotService.askBot(msg)
      .pipe(first())
      .subscribe({
        next: (data) => {
          this.messages.push({ text: data.reply, from: 'bot' });
          this.isLoading = false;
        },
        error: (error) => {
          this.messages.push({ text: 'My flames are weak (Server Error). Please try again.', from: 'bot' });
          this.isLoading = false;
        }
      });
  }
}