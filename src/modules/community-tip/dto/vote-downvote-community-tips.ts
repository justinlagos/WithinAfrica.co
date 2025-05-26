import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';

export class VoteorDownvoteCommunityTipsDto {
  @ApiProperty({
    description: 'Type of vote, either upvote or downvote',
    example: 'upvote',
  })
  @IsEnum(['upvote', 'downvote'], {
    message: 'Vote must be upvote or downvote',
  })
  voteType: 'upvote' | 'downvote';
}
