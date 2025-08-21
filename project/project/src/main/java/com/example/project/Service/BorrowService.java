package com.example.project.Service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;

import com.example.project.entity.Book;
import com.example.project.entity.BorrowRecord;
import com.example.project.entity.Member;
import com.example.project.repositary.BookRepository;
import com.example.project.repositary.BorrowRecordRepository;
import com.example.project.repositary.MemberRepository;

@Service
public class BorrowService {
private final BorrowRecordRepository borrowRecordRepository;
private final BookRepository bookRepository;
private final MemberRepository memberRepository;
public BorrowService(BorrowRecordRepository borrowRecordRepository, BookRepository bookRepository, MemberRepository memberRepository) {
this.borrowRecordRepository = borrowRecordRepository;
this.bookRepository = bookRepository;
this.memberRepository = memberRepository;
}
public BorrowRecord borrowBook(Long bookId, Long memberId) 
{
    Book book = bookRepository.findById(bookId).orElseThrow(() -> new RuntimeException("Book not found"));
    Member member = memberRepository.findById(memberId).orElseThrow(() -> new RuntimeException("Member not found"));
    if (book.getQuantity() <= 0) throw new RuntimeException("Book not available");
    book.setQuantity(book.getQuantity() - 1);
    bookRepository.save(book);
    BorrowRecord record = BorrowRecord.builder().book(book).member(member).borrowDate(LocalDate.now()).build();
    return borrowRecordRepository.save(record);
}
public BorrowRecord returnBook(Long recordId) 
{
    BorrowRecord record = borrowRecordRepository.findById(recordId).orElseThrow(() -> new RuntimeException("Borrow record not found"));
    if (record.getReturnDate() != null) throw new RuntimeException("Book already returned");
    record.setReturnDate(LocalDate.now());
    Book book = record.getBook();
    book.setQuantity(book.getQuantity() + 1);
    bookRepository.save(book);
    return borrowRecordRepository.save(record);
}
public List<BorrowRecord> getAllBorrowRecords() { return borrowRecordRepository.findAll(); }
}
