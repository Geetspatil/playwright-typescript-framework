import cryptoJs from 'crypto-js';

export default class CommonUtils{
    static encryptData(arg0: string) {
        throw new Error('Method not implemented.');
    }

    private secretkey: string
// initializing secret key
    constructor(){
        //.SECRET_KEY? process.env.SECRET_KEY:"";
        if(process.env.SECRET_KEY){
            this.secretkey=process.env.SECRET_KEY;
        }else{
            throw new Error("please provide secret key while starting execution")
        }
        

    }

    //provide encrypted data from string


    public encryptData(data:string){
       const encryptedData= cryptoJs.AES.encrypt(data, this.secretkey).toString()
       console.log(encryptedData);
       return encryptedData


    }
    public decryptData(encData: string){
        const decryptedData= cryptoJs.AES.decrypt(encData, this.secretkey).toString(cryptoJs.enc.Utf8)
        console.log(decryptedData)
        return decryptedData
        
    }

}