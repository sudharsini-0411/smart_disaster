class DisasterAI {
  static predictSeverity(disasterData) {
    const { type, affectedPeople, description } = disasterData;
    
    let score = 0;
    let factors = [];
    
    const typeScores = { earthquake: 8, flood: 6, fire: 5, landslide: 7, other: 4 };
    score += typeScores[type] || 4;
    factors.push(`Type: ${type}`);
    
    const people = parseInt(affectedPeople) || 0;
    if (people > 1000) { score += 3; factors.push('High population impact'); }
    else if (people > 100) { score += 2; factors.push('Medium population impact'); }
    
    const keywords = { critical: 3, emergency: 2, urgent: 2, severe: 2, casualties: 3, trapped: 3 };
    const desc = description.toLowerCase();
    Object.entries(keywords).forEach(([keyword, points]) => {
      if (desc.includes(keyword)) {
        score += points;
        factors.push(`Keyword: ${keyword}`);
      }
    });
    
    let severity, confidence;
    if (score >= 15) { severity = 'critical'; confidence = 95; }
    else if (score >= 12) { severity = 'high'; confidence = 88; }
    else if (score >= 8) { severity = 'medium'; confidence = 82; }
    else { severity = 'low'; confidence = 75; }
    
    return { predictedSeverity: severity, confidence, score, factors };
  }
}

module.exports = DisasterAI;