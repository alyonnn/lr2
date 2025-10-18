function whatCentury(year)
{
  let c = Math.ceil(+year/100);
  return c + (c%10==1&&c%100!=11?"st":c%10==2&c%100!=12?"nd":c%10==3&&c%100!=13?"rd":"th");
}