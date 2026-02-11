let users = {};

export function getUser(id) {
  if (!users[id]) {
    users[id] = {
      id,
      balance: 0,
      referrals: 0,
      referredBy: null,
    };
  }
  return users[id];
}

export function addReferral(userId, referrerId) {
  if (!referrerId) return;
  if (userId === referrerId) return;

  const user = getUser(userId);
  const referrer = getUser(referrerId);

  if (!user.referredBy) {
    user.referredBy = referrerId;
    referrer.referrals += 1;
    referrer.balance += 10;
  }
}

export function earn(userId) {
  const user = getUser(userId);
  user.balance += 1;
  return user.balance;
}
