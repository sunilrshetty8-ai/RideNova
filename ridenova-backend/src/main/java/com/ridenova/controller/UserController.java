package com.ridenova.controller;

import com.ridenova.dto.UserProfileDTO;
import com.ridenova.security.JwtUtil;
import com.ridenova.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;
    private final JwtUtil jwtUtil;

    @GetMapping("/profile")
    public ResponseEntity<UserProfileDTO> getProfile(@RequestHeader("Authorization") String authHeader) {
        String email = jwtUtil.extractEmail(authHeader.substring(7));
        return ResponseEntity.ok(userService.getUserProfileByEmail(email));
    }

    @PutMapping("/profile")
    public ResponseEntity<UserProfileDTO> updateProfile(
            @RequestHeader("Authorization") String authHeader,
            @RequestBody UserProfileDTO dto) {
        String email = jwtUtil.extractEmail(authHeader.substring(7));
        UserProfileDTO profile = userService.getUserProfileByEmail(email);
        return ResponseEntity.ok(userService.updateProfile(profile.getId(), dto));
    }
}
