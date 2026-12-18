import axios from 'axios';
export async function getQuote() {
 try { const {data}=await axios.get('https://dummyjson.com/quotes/random',{timeout:4000});
 if(typeof data.quote==='string' && typeof data.author==='string') return {quote:data.quote,author:data.author};
 } catch { console.warn('Quote service unavailable'); }
 return undefined;
}
