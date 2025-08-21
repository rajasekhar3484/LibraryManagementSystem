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

import com.example.project.Service.BookService;
import com.example.project.entity.Book;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/books")
@CrossOrigin(origins = "http://localhost:3000", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.DELETE})
public class BookController {
private final BookService bookService;
public BookController(BookService bookService) { this.bookService = bookService; }
@GetMapping
public List<Book> getAllBooks() { return bookService.getAllBooks(); }
@PostMapping
public Book createBook(@Valid @RequestBody Book book) { return bookService.saveBook(book); }
@GetMapping("/{id}")
public Book getBookById(@PathVariable Long id) { return bookService.getBookById(id); }
@DeleteMapping("/{id}")
public String deleteBook(@PathVariable Long id) { bookService.deleteBook(id); return "Book deleted"; }
}