package com.example.project.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import com.example.project.Service.MemberService;
import com.example.project.entity.Member;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/members")
@CrossOrigin(origins = "http://localhost:3000", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.DELETE})
public class MemberController {
private final MemberService memberService;
public MemberController(MemberService memberService) { this.memberService = memberService; }
@GetMapping
public List<Member> getAllMembers() { return memberService.getAllMembers(); }
@PostMapping
public Member createMember(@Valid @RequestBody Member member) { return memberService.saveMember(member); }
@GetMapping("/{id}")
public Member getMemberById(@PathVariable Long id) { return memberService.getMemberById(id); }
@DeleteMapping("/{id}")
public String deleteMember(@PathVariable Long id) { memberService.deleteMember(id); return "Member deleted"; }
}
