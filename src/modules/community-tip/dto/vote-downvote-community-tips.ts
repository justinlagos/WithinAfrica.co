import { IsEnum } from 'class-validator';

export class VoteorDownvoteCommunityTipsDto {
  @IsEnum(['upvote', 'downvote'], {
    message: 'Vote must be upvote or downvote',
  })
  voteType: 'upvote' | 'downvote';
}
