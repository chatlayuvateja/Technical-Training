package com.example.Ojas;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class UserController 
{
    @Autowired
    UserRepository ur;

    @GetMapping("/h")
    String m1()
    {
        return "hey";
    }
    @GetMapping("/reg")
    String m2()
    {
        return "reg";
    }
    @PostMapping("/register")
    String m3(@RequestBody Users u)
    {
        Users eu=this.ur.findByUsername(u.username);
        if(eu==null)
        {
            this.ur.save(u);        
            return "registration done";
        }
        else
        {
            return "username invalid";
        }
        // Users u=new Users();
        // u.username=username;
        // u.email=email;
        // u.password=psw;
        // this.ur.save(u);
        
        // m.addAttribute("uname",username);
        // m.addAttribute("mail",email);
        // m.addAttribute("pasword",psw);
        // return "result";
    }
    @PostMapping("/login")
    ResponseEntity<String> m4(@RequestBody LoginData l)
    {
        Users eu=this.ur.findByUsername(l.username);
        if(eu!=null&&eu.password.equals(l.password))
        {
            //return "login done";
            return ResponseEntity.status(HttpStatus.OK).body("login done");
        }
        else
        {
            //return "invalid data";
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("invalid data");
        }
    }
    @PostMapping("/update")
    ResponseEntity<?> m5(@RequestBody UpdatePassword up)
    {
        Users eu=this.ur.findByUsername(up.username);
        if(eu!=null&&eu.password.equals(up.password))
        {
            eu.password=up.npassword;
            this.ur.save(eu);
            //return "login done";
            return ResponseEntity.status(HttpStatus.OK).body("password updated");
        }
        else
        {
            //return "invalid data";
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("invalid data");
        }
    }
    @PostMapping("/delete")
    void m5(@RequestBody Users u)
    {
        
    }
    
    }
    
