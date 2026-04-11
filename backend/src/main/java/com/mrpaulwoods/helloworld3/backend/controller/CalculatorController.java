package com.mrpaulwoods.helloworld3.backend.controller;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/calc")
@CrossOrigin
@RequiredArgsConstructor
@Slf4j
public class CalculatorController {

    @GetMapping("/add")
    public double add(double a, double b) {
        return a + b;
    }

    @GetMapping("/subtract")
    public double subtract(double a, double b) {
        return a - b;
    }

    @GetMapping("/multiply")
    public double multiply(double a, double b) {
        return a * b;
    }

    @GetMapping("/divide")
    public double divide(double a, double b) {
        return a / b;
    }

}
