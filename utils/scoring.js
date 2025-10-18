export function calculateScore(points, numComments, createdAt) {
  const now = new Date();
  const postDate = new Date(createdAt * 1000); // HN API uses Unix timestamp
  const ageInHours = (now - postDate) / (1000 * 60 * 60);

  // Heuristic: score = (points * 0.6) + (num_comments * 0.3) - (age_in_hours * 0.1)
  const score = (points * 0.6) + (numComments * 0.3) - (ageInHours * 0.1);

  return Math.max(0, score); // Ensure non-negative score
}

export function sortPostsByScore(posts) {
  return posts.sort((a, b) => {
    const scoreA = calculateScore(a.points, a.num_comments, a.created_at_i);
    const scoreB = calculateScore(b.points, b.num_comments, b.created_at_i);
    return scoreB - scoreA; // Descending order
  });
}
