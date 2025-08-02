fetch('http://localhost:5000/api/intern-data')
  .then(res => res.json())
  .then(data => {
    document.getElementById('internName').textContent = data.name;
    document.getElementById('referralCode').textContent = data.referralCode;
    document.getElementById('donations').textContent = data.totalDonations;
    
    const list = document.getElementById('rewardList');
    data.rewards.forEach(reward => {
      const li = document.createElement('li');
      li.textContent = reward;
      list.appendChild(li);
    });
  });
