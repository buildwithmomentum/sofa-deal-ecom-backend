import { Controller, Post, Body, HttpCode, HttpStatus, Get, Headers } from '@nestjs/common';
import { 
  ApiTags, 
  ApiOperation, 
  ApiResponse, 
  ApiBody,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiUnauthorizedResponse,
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiHeader
} from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { SignupDto, SigninDto, EmailDto } from './dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  @ApiOperation({ summary: 'Register a new user' })
  @ApiBody({ type: SignupDto })
  @ApiCreatedResponse({ 
    description: 'User has been successfully registered',
    schema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
        },
        error: {
          type: 'object',
          nullable: true
        }
      }
    }
  })
  @ApiBadRequestResponse({ 
    description: 'Invalid input - email format is incorrect or password is too weak'
  })
  @ApiConflictResponse({ 
    description: 'Email is already registered'
  })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  async signup(@Body() signupDto: SignupDto) {
    return this.authService.signup(signupDto);
  }

  @Post('signin')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Authenticate a user with email and password' })
  @ApiBody({ type: SigninDto })
  @ApiOkResponse({ 
    description: 'Successfully authenticated',
    schema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
        },
        error: {
          type: 'object',
          nullable: true
        }
      }
    }
  })
  @ApiUnauthorizedResponse({ 
    description: 'Invalid credentials'
  })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  async signin(@Body() signinDto: SigninDto) {
    return this.authService.signin(signinDto);
  }

  @Post('magic-link')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Send a magic link to user email for passwordless login' })
  @ApiBody({ type: EmailDto })
  @ApiOkResponse({ 
    description: 'Magic link sent successfully',
    schema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
        },
        error: {
          type: 'object',
          nullable: true
        }
      }
    }
  })
  @ApiBadRequestResponse({ 
    description: 'Invalid email or user not found'
  })
  async signinWithOtp(@Body() emailDto: EmailDto) {
    return this.authService.signinWithOtp(emailDto.email);
  }

  @Post('reset-password')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Send password reset instructions to user email' })
  @ApiBody({ type: EmailDto })
  @ApiOkResponse({ 
    description: 'Password reset email sent successfully',
    schema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
        },
        error: {
          type: 'object',
          nullable: true
        }
      }
    }
  })
  @ApiBadRequestResponse({ 
    description: 'Invalid email format or user not found'
  })
  async resetPassword(@Body() emailDto: EmailDto) {
    return this.authService.resetPassword(emailDto.email);
  }

  @Post('signout')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sign out the current user' })
  @ApiHeader({
    name: 'Authorization',
    description: 'JWT Bearer token',
    required: true,
    schema: { type: 'string', example: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' }
  })
  @ApiOkResponse({ 
    description: 'Successfully signed out',
    schema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
        },
        error: {
          type: 'object',
          nullable: true
        }
      }
    }
  })
  @ApiUnauthorizedResponse({ 
    description: 'Invalid or expired token'
  })
  async signout(@Headers('authorization') authorization: string) {
    const token = authorization?.split(' ')[1];
    return this.authService.signout(token);
  }

  @Get('user')
  @ApiOperation({ summary: 'Get current user information' })
  @ApiHeader({
    name: 'Authorization',
    description: 'JWT Bearer token',
    required: true,
    schema: { type: 'string', example: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' }
  })
  @ApiOkResponse({ 
    description: 'User information retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        data: {
          type: 'object',
          properties: {
            user: {
              type: 'object'
            }
          }
        },
        error: {
          type: 'object',
          nullable: true
        }
      }
    }
  })
  @ApiUnauthorizedResponse({ 
    description: 'Invalid or expired token'
  })
  async getUser(@Headers('authorization') authorization: string) {
    const token = authorization?.split(' ')[1];
    return this.authService.getUser(token);
  }
} 