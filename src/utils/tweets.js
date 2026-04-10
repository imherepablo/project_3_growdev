export function normalizeTweet(tweet) {
  if (!tweet) {
    return null
  }

  return {
    ...tweet,
    likesCount: tweet.likesCount ?? tweet.likes?.length ?? tweet.likes ?? 0,
    likedByMe: Boolean(tweet.likedByMe),
    replies: Array.isArray(tweet.replies) ? tweet.replies : [],
    author: tweet.author ?? tweet.user ?? null,
  }
}
