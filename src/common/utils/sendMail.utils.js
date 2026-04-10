import nodeMailer from "nodemailer";

export const sendMail=async({to,subject,html}={})=>{
    const transporter=nodeMailer.createTransport({
        service:"gmail",
        host:"smtp.gmail.com",
        port:587,
        auth:{
            user:"amiralgotali@gmail.com",
            pass:"sefr mxrz sjcf peqw"
        }
       
    });
     await transporter.sendMail({
        from:'"Saraha App"<amiralgotali@gmail.com>',
        to,
        subject,
        html,
     })
}