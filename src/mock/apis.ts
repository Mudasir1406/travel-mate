import images from '../constants/images';
import { favorites, popularDestinations } from './data';

export const mockAPI = {
  login: async (email: string, password: string) => {
    await new Promise<void>(resolve => setTimeout(resolve, 1000));
    if (email && password) {
      return {
        token:
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwiZW1haWwiOiInICsgZW1haWwgKyAnIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
        user: {
          id: 1,
          name: 'John Traveler',
          email: email,
          avatar: images.avatar,
        },
      };
    }
    throw new Error('Invalid credentials');
  },

  getPopularDestinations: async (token: string) => {
    await new Promise<void>(resolve => setTimeout(resolve, 800));
    if (!token) {
      throw new Error('Unauthorized');
    }
    return popularDestinations;
  },

  getFavorites: async (token: string) => {
    await new Promise<void>(resolve => setTimeout(resolve, 600));
    if (!token) {
      throw new Error('Unauthorized');
    }
    return favorites;
  },
};
