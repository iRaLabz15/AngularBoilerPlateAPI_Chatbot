import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environments/environment';

@Injectable({ providedIn: 'root' })
export class ChatbotService {
    // Matches the backend route defined in server.js
    private baseUrl = `${environment.apiUrl}/chatbot`;

    constructor(private http: HttpClient) { }

    askBot(message: string, history: any[] = []): Observable<any> {
        return this.http.post<any>(`${this.baseUrl}/ask`, { message, history });
    }
}