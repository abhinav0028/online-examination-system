async function run() {
  try {
    // 1. Login as admin
    const loginRes = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@exam.com', password: 'admin123' })
    });
    const adminLogin = await loginRes.json();
    const adminToken = adminLogin.token;

    // 2. Create test
    const createRes = await fetch('http://localhost:5000/api/tests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({ title: 'Debug Test', duration: 10 })
    });
    const testRes = await createRes.json();
    const testId = testRes._id;

    // 3. Add question
    await fetch(`http://localhost:5000/api/tests/${testId}/questions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({
        questionText: 'Is this working?',
        options: ['Yes', 'No', 'Maybe', 'Idk'],
        correctAnswer: 'Yes'
      })
    });

    // 4. Fetch test as student
    const fetchRes = await fetch(`http://localhost:5000/api/tests/${testId}`, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    const data = await fetchRes.json();
    
    console.log(JSON.stringify(data, null, 2));

  } catch (error) {
    console.error(error);
  }
}
run();
