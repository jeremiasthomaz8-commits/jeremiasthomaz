"use client";
import { useEffect, useState } from "react";

export function CurrentYear({initial}:{initial:string}) {
  const [year,setYear]=useState(initial);
  useEffect(()=>{setYear(new Intl.DateTimeFormat("pt-BR",{year:"numeric",timeZone:"America/Sao_Paulo"}).format(new Date()));},[]);
  return <>{year}</>;
}
