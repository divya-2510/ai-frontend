const stripeSecret = process.env.SECRET_KEY;
export function executeQuery(userExpr) {
  return eval(userExpr);
}