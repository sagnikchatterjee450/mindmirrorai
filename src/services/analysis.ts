export interface AnalysisSection {
  title: string;
  content: string;
}

export interface AnalysisResult {
  thoughtSummary: string;
  cognitiveBiases: string;
  emotionalAnalysis: string;
  logicalGaps: string;
  betterApproach: string;
  actionableAdvice: string;
}

// Simple keyword-based analysis for local processing
function detectBiases(text: string): string {
  const biases = [];
  const lowerText = text.toLowerCase();

  if (lowerText.includes('should') && (lowerText.includes('friend') || lowerText.includes('someone'))) {
    biases.push('• **Confirmation Bias**: Relying on anecdotal evidence from others rather than objective data.');
  }

  if (lowerText.includes('already') && lowerText.includes('spent') && lowerText.includes('might as well')) {
    biases.push('• **Sunk Cost Fallacy**: Continuing an action because of previously invested resources, regardless of current value.');
  }

  if (lowerText.includes('anxious') || lowerText.includes('worried') || lowerText.includes('afraid')) {
    biases.push('• **Availability Heuristic**: Overestimating risks based on emotionally charged scenarios.');
  }

  if (lowerText.includes('everyone') || lowerText.includes('nobody') || lowerText.includes('always') || lowerText.includes('never')) {
    biases.push('• **Black-and-White Thinking**: Viewing situations in extremes without considering nuance.');
  }

  if (biases.length === 0) {
    return '• No major cognitive biases detected in this thought pattern. The reasoning appears relatively balanced.';
  }

  return biases.join('\n');
}

function analyzeEmotions(text: string): string {
  const lowerText = text.toLowerCase();
  const emotions = [];

  if (lowerText.includes('anxious') || lowerText.includes('worried') || lowerText.includes('nervous')) {
    emotions.push('• **Anxiety**: Fear of negative outcomes is influencing the decision-making process.');
  }

  if (lowerText.includes('angry') || lowerText.includes('frustrated') || lowerText.includes('upset')) {
    emotions.push('• **Frustration**: Emotional investment may be clouding objective assessment.');
  }

  if (lowerText.includes('excited') || lowerText.includes('hopeful') || lowerText.includes('enthusiastic')) {
    emotions.push('• **Optimism Bias**: Positive emotions might be leading to underestimation of risks.');
  }

  if (lowerText.includes('afraid') || lowerText.includes('scared') || lowerText.includes('fear')) {
    emotions.push('• **Fear**: Risk aversion may be preventing balanced consideration of options.');
  }

  if (emotions.length === 0) {
    return '• The emotional tone appears neutral, allowing for more objective reasoning.';
  }

  return emotions.join('\n');
}

function findLogicalGaps(text: string): string {
  const lowerText = text.toLowerCase();
  const gaps = [];

  if (lowerText.includes('because') && !lowerText.includes('data') && !lowerText.includes('evidence') && !lowerText.includes('research')) {
    gaps.push('• **Lack of Evidence**: Claims are made without supporting data or verifiable facts.');
  }

  if (lowerText.includes('everyone') || lowerText.includes('nobody') && !lowerText.includes('most') && !lowerText.includes('some')) {
    gaps.push('• **Overgeneralization**: Broad statements about groups without considering individual variations.');
  }

  if (lowerText.includes('will') && lowerText.includes('definitely') || lowerText.includes('certainly')) {
    gaps.push('• **Certainty Bias**: Assuming absolute outcomes without acknowledging uncertainty.');
  }

  if (lowerText.includes('should') && !lowerText.includes('why') && !lowerText.includes('because')) {
    gaps.push('• **Unstated Assumptions**: Rules or norms are assumed without explanation.');
  }

  if (gaps.length === 0) {
    return '• The reasoning appears logically sound with clear connections between premises and conclusions.';
  }

  return gaps.join('\n');
}

function suggestBetterApproach(text: string): string {
  const lowerText = text.toLowerCase();

  if (lowerText.includes('invest') || lowerText.includes('money') || lowerText.includes('financial')) {
    return 'Consider using a structured decision-making framework like pros/cons analysis, risk assessment matrices, or consulting multiple data sources. Focus on objective metrics rather than anecdotal experiences.';
  }

  if (lowerText.includes('presentation') || lowerText.includes('performance') || lowerText.includes('anxious')) {
    return 'Practice cognitive reframing: view the situation as a learning opportunity rather than a performance evaluation. Break down the task into smaller, manageable components.';
  }

  if (lowerText.includes('repair') || lowerText.includes('fix') || lowerText.includes('cost')) {
    return 'Apply cost-benefit analysis: compare the total cost of continued investment against the value of alternatives. Consider opportunity costs and long-term implications.';
  }

  return 'Use systematic thinking: gather relevant data, consider multiple perspectives, evaluate alternatives objectively, and make decisions based on evidence rather than intuition alone.';
}

function provideActionableAdvice(text: string): string {
  const lowerText = text.toLowerCase();
  const advice = [];

  if (lowerText.includes('invest') || lowerText.includes('decision')) {
    advice.push('• Research objective data and multiple sources before deciding');
    advice.push('• Consult with trusted advisors who have relevant expertise');
    advice.push('• Create a decision timeline to avoid rushed choices');
  }

  if (lowerText.includes('anxious') || lowerText.includes('worried')) {
    advice.push('• Break the situation into smaller, manageable steps');
    advice.push('• Practice deep breathing or mindfulness techniques');
    advice.push('• Prepare contingency plans for different outcomes');
  }

  if (lowerText.includes('cost') || lowerText.includes('money')) {
    advice.push('• Calculate the total cost and compare alternatives');
    advice.push('• Consider the opportunity cost of your choice');
    advice.push('• Set a clear budget and stick to it');
  }

  if (advice.length === 0) {
    advice.push('• Write down your assumptions and test them');
    advice.push('• Seek input from others with different perspectives');
    advice.push('• Take time to reflect before acting');
  }

  return advice.map(item => `• ${item}`).join('\n');
}

export async function analyzeThought(thought: string): Promise<string> {
  // Simulate async processing for consistency with original API
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

  const summary = thought.length > 100
    ? thought.substring(0, 100) + '...'
    : thought;

  const biases = detectBiases(thought);
  const emotions = analyzeEmotions(thought);
  const gaps = findLogicalGaps(thought);
  const approach = suggestBetterApproach(thought);
  const advice = provideActionableAdvice(thought);

  return `1. Thought Summary: ${summary}

2. Cognitive Biases Detected: ${biases}

3. Emotional Influence Analysis: ${emotions}

4. Logical Gaps: ${gaps}

5. Better Way to Think About This: ${approach}

6. Actionable Advice: ${advice}`;
}