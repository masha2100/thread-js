import { HTTPError } from '@thread-js/shared';

import { HTTPCode } from '~/libs/modules/http/http.js';
import { createToken } from '~/libs/modules/token/token.js';

import { type UserService } from '../user/user.js';
import {
  type AuthService,
  type UserSignInRequestDto,
  type UserSignInResponseDto,
  type UserSignUpRequestDto,
  type UserSignUpResponseDto
} from './libs/types/types.js';

type Constructor = {
  userService: UserService;
};

type UserWithPassword = {
  email: string;
  id: number;
  password: string;
};

class Auth implements AuthService {
  #userService: UserService;

  public constructor({ userService }: Constructor) {
    this.#userService = userService;
  }
  public register = async (
    userRequestDto: UserSignUpRequestDto
  ): Promise<UserSignUpResponseDto> => {
    return await this.#userService.create(userRequestDto);
  };

  public signIn = async (
    userRequestDto: UserSignInRequestDto
  ): Promise<UserSignInResponseDto> => {
    const user = (await this.#userService.getByEmail(
      userRequestDto.email
    )) as null | UserWithPassword;

    if (!user) {
      throw new HTTPError({
        message: 'User not found',
        status: HTTPCode.NOT_FOUND
      });
    }

    const isPasswordValid = userRequestDto.password === user.password;

    if (!isPasswordValid) {
      throw new HTTPError({
        message: 'Login failed. Invalid Email or Password',
        status: HTTPCode.UNPROCESSED_ENTITY
      });
    }

    const token = await createToken(user.id);

    return { token };
  };
}

export { Auth };
