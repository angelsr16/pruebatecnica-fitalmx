import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class TatumService {
  private readonly baseUrl: string;

  constructor(
    private readonly http: HttpService,
    private readonly config: ConfigService,
  ) {
    this.baseUrl = this.config.get('tatum.api_url');
  }

  private getHeaders() {
    return {
      accept: 'application/json',
      'x-api-key': this.config.get('tatum.api_key'),
      'x-testnet-type': this.config.get('tatum.testnet_type'),
    };
  }

  async get(path: string, params?: Record<string, string | number>) {
    const url = `${this.baseUrl}${path}`;

    const response = await firstValueFrom(
      this.http.get(url, {
        headers: this.getHeaders(),
        params,
      }),
    );

    return response.data;
  }

  async post(
    path: string,
    body?: any,
    params?: Record<string, string | number>,
  ) {
    const url = `${this.baseUrl}${path}`;

    const response = await firstValueFrom(
      this.http.post(url, body, {
        headers: this.getHeaders(),
        params,
      }),
    );

    return response.data;
  }
}
