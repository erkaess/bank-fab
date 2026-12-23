export type TransactionType = 'TRANSFER'|'QRIS'|'BILL'|'TOPUP'|'DEPOSIT';
export type Transaction = { id: string; type: TransactionType; title: string; amount: number; date: string; recipient: string; account: string; note: string; balanceAfter: number; status: 'SUCCESS'; };
export type State = { version:1; account:string; name:string; balance:number; initialBalance:number; pin:string; onboarded:boolean; tutorialDone:boolean; tutorialStep:number; showBalance:boolean; transactions:Transaction[]; };
export const STORAGE_KEY='bankfab:simulator:v1';
export const INITIAL: State={version:1,account:'8800 1234 5678',name:'Pengguna Demo',balance:0,initialBalance:0,pin:'123456',onboarded:false,tutorialDone:false,tutorialStep:0,showBalance:true,transactions:[]};
export const money=(n:number)=>'Rp'+Math.round(n).toLocaleString('id-ID');
export const safeAmount=(n:number)=>Number.isSafeInteger(n)&&n>0&&n<=1_000_000_000_000;
export const identifier=()=>globalThis.crypto?.randomUUID?.()??`fab-${Date.now()}-${Math.random().toString(36).slice(2)}`;
const clean=(x:unknown):State=>{if(!x||typeof x!=='object')return {...INITIAL};const o=x as Record<string,unknown>;
 if(o.version!==1||!Number.isSafeInteger(o.balance)||Number(o.balance)<0||!Array.isArray(o.transactions)||o.transactions.length>10000)return {...INITIAL};
 return {version:1,account:typeof o.account==='string'?o.account:INITIAL.account,name:typeof o.name==='string'?o.name.slice(0,60):INITIAL.name,balance:Number(o.balance),initialBalance:Number.isSafeInteger(o.initialBalance)?Number(o.initialBalance):Number(o.balance),pin:typeof o.pin==='string'&&/^\d{6}$/.test(o.pin)?o.pin:'123456',onboarded:!!o.onboarded,tutorialDone:!!o.tutorialDone,tutorialStep:Number.isInteger(o.tutorialStep)?Math.min(5,Math.max(0,Number(o.tutorialStep))):0,showBalance:o.showBalance!==false,transactions:o.transactions.filter(t=>t&&typeof t.id==='string'&&typeof t.amount==='number'&&Number.isSafeInteger(t.amount)&&typeof t.type==='string').slice(0,10000) as Transaction[]};};
export const readState=():State=>{try {const s=localStorage.getItem(STORAGE_KEY);return s?clean(JSON.parse(s)):{...INITIAL};}catch{return {...INITIAL};}};
export const saveState=(s:State)=>{try{localStorage.setItem(STORAGE_KEY,JSON.stringify(s));return true;}catch{return false;}};
export function debit(s:State,p:{type:TransactionType;title:string;amount:number;recipient:string;account?:string;note?:string;}):{state:State;transaction:Transaction}|{error:string}{
 if(!safeAmount(p.amount))return {error:'Masukkan nominal yang valid.'};
 if(p.amount>s.balance)return {error:`Saldo tidak mencukupi. Saldo tersedia ${money(s.balance)}.`};
 const balance=s.balance-p.amount;
 const transaction:Transaction={id:identifier(),type:p.type,title:p.title,amount:-p.amount,date:new Date().toISOString(),recipient:p.recipient,account:p.account??'-',note:p.note??'',balanceAfter:balance,status:'SUCCESS'};
 return {state:{...s,balance,transactions:[transaction,...s.transactions]},transaction};
}
export function credit(s:State,amount:number,reason:string):{state:State;transaction:Transaction}|{error:string}{
 if(!safeAmount(amount)||s.balance+amount>1_000_000_000_000)return {error:'Nominal tidak valid atau melebihi batas saldo demo.'};
 const balance=s.balance+amount;
 const transaction:Transaction={id:identifier(),type:'DEPOSIT',title:reason,amount,date:new Date().toISOString(),recipient:'BANK FAB Demo',account:s.account,note:'Dana virtual',balanceAfter:balance,status:'SUCCESS'};
 return {state:{...s,balance,transactions:[transaction,...s.transactions]},transaction};
}
export const fileDownload=(filename:string,content:string,type:string)=>{const blob=new Blob([content],{type});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),300);};
