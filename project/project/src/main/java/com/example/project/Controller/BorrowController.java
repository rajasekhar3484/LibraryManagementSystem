package com.example.project.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import com.example.project.Service.BorrowService;
import com.example.project.entity.BorrowRecord;

@RestController
@RequestMapping("/api/borrow")
@CrossOrigin(origins = "http://localhost:3000", methods = {RequestMethod.GET, RequestMethod.POST})
public class BorrowController {
private final BorrowService borrowService;
public BorrowController(BorrowService borrowService) { this.borrowService = borrowService; }
@PostMapping("/{bookId}/member/{memberId}")
public BorrowRecord borrowBook(@PathVariable Long bookId, @PathVariable Long memberId) { return borrowService.borrowBook(bookId, memberId); }
@PostMapping("/return/{recordId}")
public BorrowRecord returnBook(@PathVariable Long recordId) { return borrowService.returnBook(recordId); }
@GetMapping
public List<BorrowRecord> getAllBorrowRecords() { return borrowService.getAllBorrowRecords(); }
}
