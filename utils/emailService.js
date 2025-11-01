export const sendPasswordResetEmail = async (email, resetToken) => {
  const resetLink = `http://localhost:3000/reset-password?token=${resetToken}`;

  console.log('\n========================================');
  console.log('PASSWORD RESET EMAIL');
  console.log('========================================');
  console.log(`To: ${email}`);
  console.log(`Reset Link: ${resetLink}`);
  console.log(`This link expires in 5 minutes`);
  console.log('========================================\n');

  return true;
};
