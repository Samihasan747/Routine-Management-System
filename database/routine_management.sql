-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jul 04, 2026 at 11:23 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `routine_management`
--

-- --------------------------------------------------------

--
-- Table structure for table `courses`
--

CREATE TABLE `courses` (
  `id` int(11) NOT NULL,
  `course_code` varchar(20) NOT NULL,
  `course_name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `courses`
--

INSERT INTO `courses` (`id`, `course_code`, `course_name`) VALUES
(1, 'CSE-2201', 'Database Management Systems-I'),
(2, 'CSE-2202', 'Design and Analysis of Algorithms-I'),
(3, 'CSE-2203', 'Data and Telecommunication'),
(4, 'CSE-2204', 'Computer Architecture and Organization'),
(5, 'EEE-2205', 'Electronic Devices and Circuits'),
(6, 'CSE-2211', 'Data Structures and Algorithms Lab'),
(7, 'CSE-2212', 'Design and Analysis of Algorithms-I Lab'),
(8, 'CSE-2213', 'Data and Telecommunication Lab'),
(9, 'EEE-2214', 'Electronic Devices and Circuits Lab');

-- --------------------------------------------------------

--
-- Table structure for table `requests`
--

CREATE TABLE `requests` (
  `id` int(11) NOT NULL,
  `teacher_id` int(11) NOT NULL,
  `routine_id` int(11) NOT NULL,
  `requested_day` varchar(20) DEFAULT NULL,
  `requested_room` int(11) DEFAULT NULL,
  `requested_start_time` time DEFAULT NULL,
  `requested_end_time` time DEFAULT NULL,
  `reason` text DEFAULT NULL,
  `status` enum('Pending','Approved','Rejected') DEFAULT 'Pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `requests`
--

INSERT INTO `requests` (`id`, `teacher_id`, `routine_id`, `requested_day`, `requested_room`, `requested_start_time`, `requested_end_time`, `reason`, `status`, `created_at`) VALUES
(7, 2, 3, 'Sunday', 5, '01:30:00', '03:00:00', '30 min', 'Approved', '2026-07-04 21:07:22');

-- --------------------------------------------------------

--
-- Table structure for table `rooms`
--

CREATE TABLE `rooms` (
  `id` int(11) NOT NULL,
  `room_number` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `rooms`
--

INSERT INTO `rooms` (`id`, `room_number`) VALUES
(1, '901'),
(2, '902'),
(3, '903'),
(4, '904'),
(5, '905'),
(6, '906'),
(7, 'Lab-401'),
(8, 'Lab-403'),
(9, 'Lab-506');

-- --------------------------------------------------------

--
-- Table structure for table `routine`
--

CREATE TABLE `routine` (
  `id` int(11) NOT NULL,
  `course_id` int(11) NOT NULL,
  `teacher_id` int(11) NOT NULL,
  `room_id` int(11) NOT NULL,
  `day` enum('Saturday','Sunday','Monday','Tuesday','Wednesday','Thursday','Friday') NOT NULL,
  `start_time` time NOT NULL,
  `end_time` time NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `routine`
--

INSERT INTO `routine` (`id`, `course_id`, `teacher_id`, `room_id`, `day`, `start_time`, `end_time`) VALUES
(1, 1, 4, 1, 'Sunday', '09:00:00', '10:30:00'),
(2, 2, 3, 2, 'Sunday', '10:45:00', '12:15:00'),
(3, 5, 5, 5, 'Sunday', '01:30:00', '03:00:00'),
(4, 3, 2, 3, 'Monday', '09:00:00', '10:30:00'),
(5, 4, 2, 4, 'Monday', '10:45:00', '12:15:00'),
(6, 6, 4, 7, 'Tuesday', '09:00:00', '11:30:00'),
(7, 7, 3, 8, 'Tuesday', '12:00:00', '02:30:00'),
(8, 8, 2, 9, 'Wednesday', '09:00:00', '11:30:00'),
(9, 9, 5, 9, 'Wednesday', '12:00:00', '02:30:00');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','teacher','student') NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id` , `name`              , `email`     , `password`, `role`, `created_at`) VALUES
(1, 'Admin'               , 'admin@gmail.com'   , 'admin123'  , 'admin'   , '2026-07-04 20:43:12'),
(2, 'Afsana Zaman Nipa'   , 'afsana@gmail.com'  , 'teacher123', 'teacher' , '2026-07-04 20:43:12'),
(3, 'Suprio Kumar Kundu'  , 'suprio@gmail.com'  , 'teacher123', 'teacher' , '2026-07-04 20:43:12'),
(4, 'Amartya Kundu Durjoy', 'durjoy@gmail.com'  , 'teacher123', 'teacher' , '2026-07-04 20:43:12'),
(5, 'Samia Akter Ringky'  , 'samia@gmail.com'   , 'teacher123', 'teacher' , '2026-07-04 20:43:12'),
(6, 'Sami Hasan'          , 'sami@gmail.com'    , 'student123', 'student' , '2026-07-04 20:43:12'),
(7, 'Sadiqun Nabi'        , 'sadiq@gmail.com'   , 'student456', 'student' , '2026-07-04 20:43:12');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `courses`
--
ALTER TABLE `courses`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `course_code` (`course_code`);

--
-- Indexes for table `requests`
--
ALTER TABLE `requests`
  ADD PRIMARY KEY (`id`),
  ADD KEY `teacher_id` (`teacher_id`),
  ADD KEY `routine_id` (`routine_id`),
  ADD KEY `requested_room` (`requested_room`);

--
-- Indexes for table `rooms`
--
ALTER TABLE `rooms`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `room_number` (`room_number`);

--
-- Indexes for table `routine`
--
ALTER TABLE `routine`
  ADD PRIMARY KEY (`id`),
  ADD KEY `course_id` (`course_id`),
  ADD KEY `teacher_id` (`teacher_id`),
  ADD KEY `room_id` (`room_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `courses`
--
ALTER TABLE `courses`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `requests`
--
ALTER TABLE `requests`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `rooms`
--
ALTER TABLE `rooms`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `routine`
--
ALTER TABLE `routine`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `requests`
--
ALTER TABLE `requests`
  ADD CONSTRAINT `requests_ibfk_1` FOREIGN KEY (`teacher_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `requests_ibfk_2` FOREIGN KEY (`routine_id`) REFERENCES `routine` (`id`),
  ADD CONSTRAINT `requests_ibfk_3` FOREIGN KEY (`requested_room`) REFERENCES `rooms` (`id`);

--
-- Constraints for table `routine`
--
ALTER TABLE `routine`
  ADD CONSTRAINT `routine_ibfk_1` FOREIGN KEY (`course_id`) REFERENCES `courses` (`id`),
  ADD CONSTRAINT `routine_ibfk_2` FOREIGN KEY (`teacher_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `routine_ibfk_3` FOREIGN KEY (`room_id`) REFERENCES `rooms` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
