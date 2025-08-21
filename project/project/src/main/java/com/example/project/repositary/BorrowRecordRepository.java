package com.example.project.repositary;



import com.example.project.entity.BorrowRecord;
import org.springframework.data.jpa.repository.JpaRepository;


public interface BorrowRecordRepository extends JpaRepository<BorrowRecord, Long> {}
