package com.example.Ojas;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Users {
@Id
@GeneratedValue(strategy=GenerationType.IDENTITY)
int xyz;
String username;
String email;
String password;

public String getUsername()
{
     return username;
}
public void setUsername(String uname) 
{
     this.username = uname; 
}
public String getEmail() 
{
     return email; 
    }
public void setEmail(String mail) 
{
     this.email = mail; 
    }
public String getPassword() 
{
     return password; 
    }
public void setPassword(String psw) 
{
     this.password = psw; 
    }
}
