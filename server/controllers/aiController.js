const axios = require('axios');
const Employee = require('../models/Employee');

// @desc    Get AI recommendations for an employee
// @route   POST /api/ai/recommend
// @access  Private
const getRecommendation = async (req, res) => {
  try {
    const { employeeId } = req.body;

    if (!employeeId) {
      return res.status(400).json({ message: 'Employee ID is required' });
    }

    const employee = await Employee.findById(employeeId);

    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    const prompt = `
      Analyze the following employee's performance and provide suggestions.
      
      Employee Details:
      - Name: ${employee.name}
      - Department: ${employee.department}
      - Skills: ${employee.skills.join(', ')}
      - Performance Score: ${employee.performanceScore}/100
      - Years of Experience: ${employee.experience}
      
      Please suggest:
      1. Promotion eligibility (Yes/No with brief reasoning)
      2. Missing skills they should acquire for career growth in their department
      3. Training recommendations
      4. General improvement feedback
      
      Format the response clearly in JSON format with the following keys: promotionEligibility, missingSkills (array of strings), trainingRecommendations, feedback.
    `;

    // Using OpenRouter/OpenAI compatible endpoint
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'openai/gpt-3.5-turbo', // You can change the model
        messages: [
          { role: 'system', content: 'You are an expert HR analytics assistant.' },
          { role: 'user', content: prompt }
        ],
        response_format: { type: 'json_object' }
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    let aiContent = response.data.choices[0].message.content;
    
    try {
      // Parse JSON from the AI response
      const parsedRecommendation = JSON.parse(aiContent);
      res.status(200).json(parsedRecommendation);
    } catch (parseError) {
       // Fallback if AI didn't return perfect JSON
       res.status(200).json({
          promotionEligibility: "Could not parse specific field.",
          missingSkills: [],
          trainingRecommendations: "Could not parse specific field.",
          feedback: aiContent
       });
    }

  } catch (error) {
    console.error('AI Error:', error.response?.data || error.message);
    res.status(500).json({ message: 'Error fetching AI recommendation', error: error.message });
  }
};

module.exports = {
  getRecommendation
};
