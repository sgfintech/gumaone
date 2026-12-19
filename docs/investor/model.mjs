// GumaKart pre-seed model at the Dec 2026 prices. All inputs are assumptions.
const PLAN = 0.8*199 + 0.2*399;            // blended paid plan, PHP/month
const AOV = 600, GMV = 15000;              // order value, GMV per merchant per month
const ORDERS = GMV/AOV;                    // 25 orders/month
const FREE_FEE = (share) => ORDERS*share*(0.025*AOV + 5); // Free-plan fee per merchant per month
const cases = {
  conservative: { m:[270,1800,6000],  paid:[0.07,0.18,0.25], online:0.10, bayango:0 },
  base:         { m:[450,3000,10000], paid:[0.10,0.25,0.35], online:0.15, bayango:0 },
  upside:       { m:[450,3000,10000], paid:[0.10,0.25,0.35], online:0.15, bayango:0.40 },
};
const billingMonthsY1 = 6;                 // billing opens mid-year 1, after payment checks + courier booking ship
const cost = [5e6, 16e6, 24e6];            // Nov 2026 deck cost estimate, not CFO-checked
for (const [name,c] of Object.entries(cases)) {
  const rows = c.m.map((m,i) => {
    const paid = m*c.paid[i], free = m-paid;
    const months = i===0 ? billingMonthsY1 : 12;
    const plans = paid*PLAN*months;
    const fees = free*FREE_FEE(c.online)*12;
    const delivery = m*ORDERS*c.bayango*20*12;  // PHP 20 margin per BayanGo parcel
    const rev = plans+fees+delivery;
    return { year:2027+i, merchants:m, paidShare:c.paid[i], plans, fees, delivery, rev, arpu: rev/12/m, cost:cost[i], net: rev-cost[i] };
  });
  console.log(name); console.table(rows.map(r=>({year:r.year, merchants:r.merchants, paid:r.paidShare, plansM:(r.plans/1e6).toFixed(2), feesM:(r.fees/1e6).toFixed(2), deliveryM:(r.delivery/1e6).toFixed(2), revM:(r.rev/1e6).toFixed(2), arpu:r.arpu.toFixed(0), netM:(r.net/1e6).toFixed(2)})));
}
const y3arpu = (3500*PLAN + 6500*FREE_FEE(0.15))/10000;
console.log("blended plan", PLAN, "free fee/merchant", FREE_FEE(0.15), "Y3 base ARPU", y3arpu.toFixed(1), "break-even merchants at Y3 cost", Math.round(24e6/12/y3arpu));
console.log("break-even merchants, upside ARPU", Math.round(24e6/12/(y3arpu + ORDERS*0.4*20)));
