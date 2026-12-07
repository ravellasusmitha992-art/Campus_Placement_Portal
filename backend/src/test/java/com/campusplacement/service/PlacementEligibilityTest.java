package com.campusplacement.service;

import com.campusplacement.entity.PlacementDrive;
import com.campusplacement.entity.Student;
import com.campusplacement.repository.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.mock;

class PlacementEligibilityTest {

    private PlacementService service;
    private Student student;
    private PlacementDrive drive;

    @BeforeEach
    void setUp() {
        service = new PlacementService(
            mock(StudentRepository.class),
            mock(PlacementDriveRepository.class),
            mock(ApplicationRepository.class),
            mock(InterviewRepository.class),
            mock(PlacementResultRepository.class),
            mock(NotificationRepository.class)
        );

        student = new Student();
        student.setCgpa(7.5);
        student.setTenthPercentage(80.0);
        student.setTwelfthPercentage(75.0);
        student.setBacklogs(0);
        student.setDepartment("IT");
        student.setGraduationYear(2027);

        drive = new PlacementDrive();
        drive.setMinCgpa(7.0);
        drive.setMinTenthPercentage(75.0);
        drive.setMinTwelfthPercentage(70.0);
        drive.setMaxBacklogs(1);
        drive.setEligibleDepartments("CSE, IT, ECE");
        drive.setGraduationYear(2027);
    }

    @Test
    void shouldAllowEligibleStudent() {
        assertTrue(service.eligible(student, drive));
    }

    @Test
    void shouldRejectStudentBelowMinimumCgpa() {
        student.setCgpa(6.5);
        assertFalse(service.eligible(student, drive));
    }

    @Test
    void shouldRejectStudentBelowMinimumTenthPercentage() {
        student.setTenthPercentage(60.0);
        assertFalse(service.eligible(student, drive));
    }

    @Test
    void shouldRejectStudentBelowMinimumTwelfthPercentage() {
        student.setTwelfthPercentage(60.0);
        assertFalse(service.eligible(student, drive));
    }

    @Test
    void shouldRejectStudentWithExcessBacklogs() {
        student.setBacklogs(2);
        assertFalse(service.eligible(student, drive));
    }

    @Test
    void shouldRejectStudentFromIneligibleDepartment() {
        student.setDepartment("MECH");
        assertFalse(service.eligible(student, drive));
    }

    @Test
    void shouldRejectStudentFromDifferentGraduationYear() {
        student.setGraduationYear(2026);
        assertFalse(service.eligible(student, drive));
    }

    @Test
    void shouldRejectNullStudentOrDrive() {
        assertFalse(service.eligible(null, drive));
        assertFalse(service.eligible(student, null));
    }

    @Test
    void shouldRejectStudentWithMissingAcademicDetails() {
        student.setCgpa(null);
        assertFalse(service.eligible(student, drive));
    }

    @Test
    void shouldRejectDriveWithoutEligibleDepartments() {
        drive.setEligibleDepartments(null);
        assertFalse(service.eligible(student, drive));
    }

    @Test
    void shouldAllowStudentMeetingExactEligibilityBoundaries() {
        student.setCgpa(7.0);
        student.setTenthPercentage(75.0);
        student.setTwelfthPercentage(70.0);
        student.setBacklogs(1);

        assertTrue(service.eligible(student, drive));
    }
}
