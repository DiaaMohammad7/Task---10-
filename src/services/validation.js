export class HttpError extends Error { constructor(status, message) { super(message); this.status = status; } }
export function textField(value, name, max) {
 if(typeof value !== 'string' || !value.trim() || value.trim().length > max) throw new HttpError(400, `${name} must contain 1-${max} characters`);
 return value.trim();
}
export function validImage(buffer, mime) {
 if(mime==='image/jpeg') return buffer.length>=3 && buffer.subarray(0,3).equals(Buffer.from([255,216,255]));
 if(mime==='image/png') return buffer.length>=8 && buffer.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
 if(mime==='image/webp') return buffer.length>=12 && buffer.toString('ascii',0,4)==='RIFF' && buffer.toString('ascii',8,12)==='WEBP';
 return false;
}
