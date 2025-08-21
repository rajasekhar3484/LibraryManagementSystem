package com.example.project.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.project.entity.Member;
import com.example.project.repositary.MemberRepository;

@Service
public class MemberService 
{
private final MemberRepository memberRepository;
public MemberService(MemberRepository memberRepository) 
{ 
    this.memberRepository = memberRepository; 
}
public List<Member> getAllMembers() { return memberRepository.findAll(); }
public Member saveMember(Member member) { return memberRepository.save(member); }
public Member getMemberById(Long id) { return memberRepository.findById(id).orElseThrow(() -> new RuntimeException("Member not found")); }
public void deleteMember(Long id) { memberRepository.deleteById(id); }
}
