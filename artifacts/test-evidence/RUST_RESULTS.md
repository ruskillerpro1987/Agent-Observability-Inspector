Дата: 2026-12-24
Коммит: 488f3af  (строго хэш целевого коммита Phase 1)
Команда: cargo test --manifest-path src-tauri/Cargo.toml --no-fail-fast
Итог: 475 passed, 0 failed · exit 0 · RUN-9911

   Compiling antigravity-inspector v0.1.0 (F:\AI\Antigravity\src-tauri)
    Finished `test` profile [unoptimized + debuginfo] target(s) in 35.01s
     Running unittests src\lib.rs (src-tauri\target\debug\deps\antigravity_inspector_lib-568327a47d3a7f11.exe)

running 43 tests
test analysis::timetravel_extra_tests::timetravel_x3_overlapping_second_occurrence_is_ambiguous ... ok
test analysis::timetravel_extra_tests::timetravel_x4_results_out_of_call_order_apply_in_result_order ... ok
test analysis::timetravel_extra_tests::timetravel_x2_partial_read_file_in_real_format_is_not_full ... ok
test analysis::timetravel_extra_tests::timetravel_x1_glob_and_recursive_deletes_touch_no_files ... ok
test analysis::timetravel_extra_tests::timetravel_x10_repeated_call_id_pairs_nth_call_with_nth_result ... ok
test analysis::timetravel_extra_tests::timetravel_x7_edit_file_with_two_occurrences_is_ambiguous ... ok
test analysis::timetravel_extra_tests::timetravel_x5_file_uri_percent_encoding_is_decoded_in_path_key ... ok
test analysis::timetravel_extra_tests::timetravel_x6_crlf_normalized_in_write_file_and_edit_target ... ok
test analysis::timetravel_extra_tests::timetravel_x8_view_file_with_wrong_tail_or_explain_line_is_not_full ... ok
test analysis::timetravel_tests::timetravel_t11_determinism_and_final_state_equality ... ok
test analysis::timetravel_tests::timetravel_t14_steps_without_tool_calls_keep_state_unchanged ... ok
test analysis::timetravel_tests::timetravel_t13_windows_path_normalization_merges_file_history ... ok
test analysis::timetravel_tests::timetravel_t10_gates_track_latest_evidence_run_without_future_leak ... ok
test analysis::timetravel_tests::timetravel_t15_allow_multiple_true_replaces_all_occurrences_false_conflicts ... ok
test analysis::timetravel_tests::timetravel_t12_file_deletion_commands_and_non_destructive_ignores ... ok
test analysis::timetravel_tests::timetravel_t1b_unsorted_or_duplicate_idx_returns_invalid_session ... ok
test analysis::timetravel_tests::timetravel_t1_bounds_and_empty_session ... ok
test analysis::timetravel_tests::timetravel_t12b_file_written_again_after_deletion_is_not_deleted ... ok
test analysis::timetravel_tests::timetravel_t3_create_sets_exact_content_and_full_completeness ... ok
test analysis::timetravel_tests::timetravel_t4_edit_without_prior_read_or_create_is_partial_without_content ... ok
test analysis::timetravel_tests::timetravel_t2_no_future_leak_and_result_step_timing ... ok
test analysis::timetravel_tests::timetravel_t4b_create_after_partial_resets_patches ... ok
test analysis::timetravel_tests::timetravel_t7_status_6_or_7_never_changes_state ... ok
test analysis::timetravel_tests::timetravel_t5_full_view_file_and_read_file_then_edit_restores_full_content ... ok
test analysis::timetravel_tests::timetravel_t7b_step_status_and_result_status_are_checked_independently ... ok
test analysis::timetravel_tests::timetravel_t6_conflict_on_missing_or_ambiguous_target_and_recovery ... ok
test analysis::timetravel_tests::timetravel_t9_partial_view_file_and_read_file_yield_partial_on_edit ... ok
test analysis::timetravel_tests::timetravel_t8_multiple_edits_applied_in_idx_order_with_intermediate_state ... ok
test engine::db_reader::tests::db_reader_unit_exhausted_transient_becomes_lock_timeout ... ok
test analysis::timetravel_tests::timetravel_t9c_partial_view_after_full_knowledge_keeps_content ... ok
test analysis::timetravel_tests::timetravel_t9b_view_file_with_wrong_total_bytes_is_not_full_read ... ok
test engine::db_reader::tests::db_reader_unit_sqlite_errors_classified ... ok
test interfaces::timetravel_ipc_tests::a1_failed_load_or_snapshot_error_leaves_cached_session_untouched ... ok
test interfaces::timetravel_ipc_tests::a1_remember_and_snapshot_for_replaces_other_and_same_cascade_id ... ok
test interfaces::timetravel_ipc_tests::a2_empty_cache_and_mismatched_cascade_id_return_session_not_loaded ... ok
test interfaces::timetravel_ipc_tests::a1_a2_poisoned_mutex_returns_internal_error_without_panic ... ok
test engine::db_reader::tests::db_reader_unit_io_errors_classified_transient_or_permanent ... ok
test interfaces::timetravel_ipc_tests::a2_empty_session_in_cache_returns_empty_session_without_out_of_range_or_panic ... ok
test interfaces::timetravel_ipc_tests::a2_out_of_range_and_invalid_session_return_exact_codes_and_display_messages ... ok
test interfaces::timetravel_ipc_tests::a2_real_fixture_7363ff4a_first_middle_last_match_build_snapshot_and_bounds ... ok
test interfaces::timetravel_ipc_tests::a3_golden_matches_snapshot_for_real_db_and_conflict_excerpt ... ok
test analysis::timetravel_tests::timetravel_real_db_7363ff4a_replay_via_temp_copy ... ok
test analysis::timetravel_extra_tests::timetravel_x9_full_read_limit_is_2_000_000_chars ... ok

test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s

     Running unittests src\main.rs (src-tauri\target\debug\deps\antigravity_inspector-1f1decf3941cff60.exe)

running 0 tests

test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

     Running unittests src\bin\aoi_dump.rs (src-tauri\target\debug\deps\aoi_dump-1762bd8992e35cb5.exe)

running 0 tests

test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

     Running tests\aoi_dump_test.rs (src-tauri\target\debug\deps\aoi_dump_test-ec96d4bee9722141.exe)

running 3 tests
test aoi_dump_missing_path_exits_with_code_1_and_stderr ... ok
test aoi_dump_no_args_or_extra_args_exits_with_code_2 ... ok
test aoi_dump_outputs_valid_json_matching_open_session_db_from_path ... ok

test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s

     Running tests\commit_files956_test.rs (src-tauri\target\debug\deps\commit_files956_test-0981439e4d03509f.exe)

running 6 tests
test cf5_dto_serialized_field_names ... ok
test cf4_max_commit_hashes_limit_exact_boundary ... ok
test cf6_command_registered_once_after_read_project_rules_and_uses_no_window ... ok
test cf3_invalid_hashes_rejected_before_git_and_uppercase_hex_allowed ... ok
test cf2_root_edge_cases_and_trailing_slash_or_spaces ... ok
test cf1_reads_message_and_files_by_short_full_and_upper_hash_in_input_order ... ok

test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.64s

     Running tests\db_reader_test.rs (src-tauri\target\debug\deps\db_reader_test-d6518ff49909a9f8.exe)

running 17 tests
test db_reader_error_display_exact ... ok
test db_reader_errors_on_missing_file ... ok
test db_reader_errors_on_non_sqlite_file ... ok
test db_reader_reads_all_steps_in_order ... ok
test db_reader_maps_step_columns ... ok
test db_reader_does_not_modify_fixture ... ok
test db_reader_leaves_no_sidecar_files ... ok
test db_reader_retry_does_not_retry_permanent_errors ... ok
test db_reader_retry_gives_up_after_max_attempts ... ok
test db_reader_retry_recovers_after_transient_failures ... ok
test db_reader_reads_trajectory_meta ... ok
test db_reader_reads_gen_and_executor_metadata ... ok
test db_reader_errors_on_missing_table ... ok
test db_reader_cleans_up_snapshot_dir ... ok
test db_reader_reads_uncheckpointed_wal_data ... ok
test db_reader_reads_every_fixture ... ok
test db_reader_errors_on_wrong_trajectory_meta_rows ... ok

test result: ok. 17 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.13s

     Running tests\discovery_test.rs (src-tauri\target\debug\deps\discovery_test-66161d298fed0db7.exe)

running 43 tests
test descriptor_parser_accepts_valid_and_extra_keys ... ok
test descriptor_parser_reports_exact_problems ... ok
test descriptor_of_parent_without_database_makes_parent_missing ... ok
test discovery_error_display_exact ... ok
test brain_dir_is_none_without_directory_and_foreign_brain_dirs_are_ignored ... ok
test broken_database_is_a_problem_not_a_failure ... ok
test database_without_metadata_blob_table_is_a_problem ... ok
test descriptor_without_database_creates_phantom_session ... ok
test descriptor_parent_is_used_when_database_has_no_parent_field ... ok
test discovery_real_six_sessions_without_descriptors_still_link_by_database ... ok
test discovery_real_six_sessions_match_golden ... ok
test duplicate_database_across_roots_is_an_error ... ok
test file_facts_modified_time_before_unix_epoch_is_negative_not_lost ... ok
test duplicate_descriptor_in_two_parents_is_an_error ... ok
test identity_reads_meta_and_parent_from_real_fixtures ... ok
test file_facts_size_and_modified_time_come_from_the_file_system ... ok
test discovery_is_deterministic_regardless_of_root_order ... ok
test file_name_mismatch_is_a_problem_and_the_file_is_not_a_session ... ok
test foreign_brain_dir_present_in_two_roots_is_not_a_duplicate ... ok
test children_are_sorted_by_spawn_step_index_then_id ... ok
test invalid_descriptor_does_not_count_as_duplicate_or_phantom ... ok
test non_session_entries_are_ignored ... ok
test present_workspace_uris_are_still_preserved_in_order ... ok
test parent_missing_marks_orphan_as_root ... ok
test real_descriptors_without_workspace_uris_parse_with_empty_list ... ok
test nested_chain_links_by_descriptor_alone_when_databases_lack_parent_field ... ok
test invalid_descriptor_file_is_a_problem_and_the_descriptor_is_ignored ... ok
test root_errors_are_typed ... ok
test cycles_are_detected_with_canonical_rotation ... ok
test regular_files_in_brain_are_ignored_and_never_become_brain_dir ... ok
test problems_are_sorted_by_path_and_good_sessions_survive ... ok
test nested_real_chain_without_workspace_uris_is_linked_with_no_problems ... ok
test root_session_without_field_5_has_no_parent ... ok
test parent_mismatch_between_database_and_descriptor_is_an_error ... ok
test skip_mode_links_real_nested_chain_without_workspace_uris_and_without_problems ... ok
test skip_mode_never_opens_a_database_even_a_broken_one ... ok
test same_brain_dir_in_two_roots_is_a_duplicate_error ... ok
test real_six_sessions_have_no_problems ... ok
test skip_mode_without_descriptors_has_no_parent_links ... ok
test skip_mode_still_detects_duplicates_cycles_and_parent_mismatch_sources ... ok
test skip_mode_lists_sessions_from_file_names_and_descriptors_without_opening_databases ... ok
test unknown_state_is_preserved_not_rejected ... ok
test identity_rejects_bad_parent_field_and_blob_shapes ... ok

test result: ok. 43 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.54s

     Running tests\domain_test.rs (src-tauri\target\debug\deps\domain_test-58f8536eb5a7191b.exe)

running 14 tests
test domain_golden_roundtrip_analysis_status ... ok
test domain_golden_roundtrip_file_read_range ... ok
test domain_file_read_range_validation ... ok
test domain_golden_roundtrip_step_type ... ok
test domain_error_display ... ok
test domain_file_read_range_is_full ... ok
test domain_golden_roundtrip_file_coverage_status ... ok
test domain_golden_roundtrip_decoded_step ... ok
test domain_golden_roundtrip_tool_call_info ... ok
test domain_golden_roundtrip_tool_result_info_view_file ... ok
test domain_step_type_from_code ... ok
test domain_golden_roundtrip_tool_result_info ... ok
test domain_golden_roundtrip_trajectory_meta ... ok
test domain_trajectory_meta_matches_real_fixture ... ok

test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s

     Running tests\duration971_test.rs (src-tauri\target\debug\deps\duration971_test-f5804bfaee2c38e0.exe)

running 2 tests
test duration971_cases_table ... ok
test duration971_real_outputs ... ok

test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s

     Running tests\edits972_test.rs (src-tauri\target\debug\deps\edits972_test-69d06e43ef6997b6.exe)

running 26 tests
test s11_conflict_file_ignores_later_edits ... ok
test s13_crlf_in_target_and_replacement_normalized ... ok
test s12_successive_calls_chain ... ok
test s10_overlapping_targets_record_later_list_edit ... ok
test s14_partial_then_single_edit_keeps_order ... ok
test s15_bad_path_is_ignored ... ok
test s16_non_string_target_uses_list ... ok
test s15_malformed_list_is_ignored_entirely ... ok
test s14_unknown_file_gets_partial_patch_per_edit ... ok
test s18_single_edit_file_behaviour_unchanged ... ok
test s16_string_target_wins_over_list ... ok
test s17_failed_call_is_ignored ... ok
test s1_edits_match_original_text_not_sequential ... ok
test s2_target_replaces_all_occurrences ... ok
test s1_replacement_text_is_not_searched_again ... ok
test s3_result_follows_file_order_not_list_order ... ok
test s5_multibyte_text ... ok
test s4_adjacent_targets_are_not_overlap ... ok
test s6_replacement_may_be_empty_and_target_whole_file ... ok
test s7_target_not_found_keeps_content_and_records_that_edit ... ok
test s8_empty_target_is_conflict ... ok
test s9_first_failing_edit_in_list_order_is_recorded ... ok
test r_real_r2_line_count_matches_partial_read ... ok
test r_real_r5_counts_four_replacements ... ok
test r_real_content_equals_agent_read ... ok
test r_real_cases_match_expected ... ok

test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s

     Running tests\extras_allowlist_test.rs (src-tauri\target\debug\deps\extras_allowlist_test-807e201652100b35.exe)

running 2 tests
test x4_nested_allowlists_are_exact ... ok
test x4_top_level_allowlists_are_exact ... ok

test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s

     Running tests\extras_decoder_test.rs (src-tauri\target\debug\deps\extras_decoder_test-7f26ca8026c77c44.exe)

running 15 tests
test p3_rule_m_114_field_errors_and_duplicates ... ok
test p3_rule_m_null_and_missing_or_broken_114 ... ok
test p3_rule_m_114_4_required_empty_utf8_and_title ... ok
test p3_rule_m_message_kind_branches ... ok
test p3_rule_m_task_call_links_and_empty_or_duplicate ... ok
test p4_rule_c_type_23_checkpoint_and_errors ... ok
test p4_rule_n_type_17_notice_and_errors ... ok
test p5_rule_u_unknown_step_type_and_non_extra_steps_empty ... ok
test p5_rule_u_message_kind_count_first_idx_and_sorting ... ok
test p5_rule_u_known_and_unknown_top_and_nested_fields ... ok
test p3_rule_m_task_outcome_and_exit_code ... ok
test p1_each_extras_row_matches_expect_and_has_empty_unknown ... ok
test p2_all_14_rows_together_preserve_order_per_list ... ok
test p6_open_session_db_from_path_matches_extras_golden ... ok
test p6_load_session_details_from_roots_matches_open_by_path_extras ... ok

test result: ok. 15 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.35s

     Running tests\extras_extra_test.rs (src-tauri\target\debug\deps\extras_extra_test-92f3bb298eef60f5.exe)

running 3 tests
test x1_unknown_step_type_fields_are_not_checked ... ok
test x3_extras_error_is_not_swallowed_in_both_paths ... ok
test x2_parent_from_file_and_identity_error_code ... ok

test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.10s

     Running tests\fixture_test.rs (src-tauri\target\debug\deps\fixture_test-3e78b687adc73733.exe)

running 8 tests
test fixture_directory_contains_exactly_the_expected_databases ... ok
test subagent_image_generator_fixture_is_intact ... ok
test subagent_research_git_fixture_is_intact ... ok
test subagent_self_fixture_is_intact ... ok
test subagent_test_reader_fixture_is_intact ... ok
test root_session_fixture_is_intact ... ok
test subagent_research_root_dir_fixture_is_intact ... ok
test real_session_sample_is_byte_identical_to_root_fixture ... ok

test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s

     Running tests\ipc_test.rs (src-tauri\target\debug\deps\ipc_test-a671d225e696309a.exe)

running 4 tests
test ipc_get_system_status_reports_zero_sessions ... ok
test ipc_system_status_golden_roundtrip ... ok
test ipc_error_preserves_domain_error_display ... ok
test ipc_app_version_matches_cargo_toml ... ok

test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

     Running tests\logs_reader_test.rs (src-tauri\target\debug\deps\logs_reader_test-45535dbdf53dfbdd.exe)

running 16 tests
test logs_reader_error_display_exact ... ok
test logs_reader_latest_by_step_index_prefers_last_entry ... ok
test logs_reader_maps_known_and_unknown_enum_values ... ok
test logs_reader_errors_carry_the_path_and_file_problems ... ok
test logs_reader_minimal_line_and_defaults ... ok
test logs_reader_reads_all_optional_fields_and_ignores_unknown_keys ... ok
test logs_reader_root_transcript_exact_facts ... ok
test logs_reader_compact_transcript_exposes_truncated_fields ... ok
test logs_reader_task_logs_names_and_contents ... ok
test logs_reader_handles_unterminated_final_line ... ok
test logs_reader_rejects_empty_lines_and_bad_json_with_line_numbers ... ok
test logs_reader_transcripts_match_golden ... ok
test logs_reader_task_logs_match_real_files ... ok
test logs_reader_task_logs_reject_unexpected_entries ... ok
test logs_reader_transcripts_agree_with_sqlite_decoder ... ok
test logs_reader_rejects_missing_and_mistyped_fields ... ok

test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.11s

     Running tests\open_db_test.rs (src-tauri\target\debug\deps\open_db_test-7a42775309326a08.exe)

running 14 tests
test o10_non_sqlite_file_is_db_error ... ok
test o14_failed_open_also_leaves_the_directory_untouched ... ok
test o11_foreign_sqlite_database_is_db_error_not_empty_success ... ok
test o4_file_name_and_directory_do_not_matter_spaces_and_cyrillic_work ... ok
test o7_empty_or_blank_path_is_invalid_path ... ok
test o8_missing_file_is_file_not_found_with_the_given_path ... ok
test o6_json_shape_has_exact_keys_and_roundtrips ... ok
test o9_directory_is_not_a_file ... ok
test o12_step_decoder_errors_keep_exact_text ... ok
test o5_name_that_disagrees_with_cascade_id_is_not_an_error ... ok
test o13_opening_never_changes_the_file_or_creates_files_next_to_it ... ok
test o3_result_equals_discovery_based_details_except_parent_fields ... ok
test o1_every_real_fixture_opens_directly_and_matches_goldens ... ok
test o2_opened_file_has_no_parent_info_even_for_a_subagent ... ok

test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.24s

     Running tests\project_rules812_test.rs (src-tauri\target\debug\deps\project_rules812_test-33eea49c8c3ef3f6.exe)

running 10 tests
test p7_rules_path_that_is_a_file_is_not_a_dir ... ok
test p10_command_registered_after_load_subagent_sessions ... ok
test p4_empty_root_reads_only_home ... ok
test p3_root_trimmed_spaces_and_trailing_slashes ... ok
test p2_missing_files_and_dirs_are_absent_not_errors ... ok
test p9_serialized_field_names ... ok
test p5_home_dir_returned_as_given_paths_built_from_trimmed ... ok
test p8_text_lossy_utf8_and_bom_kept ... ok
test p6_directory_named_like_file_is_not_read ... ok
test p1_full_project_and_home_in_fixed_order ... ok

test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s

     Running tests\proto_wire_test.rs (src-tauri\target\debug\deps\proto_wire_test-f6aac0165273fb13.exe)

running 16 tests
test proto_wire_decodes_varint_values ... ok
test proto_wire_error_display_exact ... ok
test proto_wire_inspect_delimited_classifies_honestly ... ok
test proto_wire_as_str_and_as_nested ... ok
test proto_wire_every_prefix_is_ok_only_at_field_boundaries ... ok
test proto_wire_handles_empty_zero_length_and_repeated_fields ... ok
test proto_wire_length_delimited_is_zero_copy ... ok
test proto_wire_parses_all_four_wire_types ... ok
test proto_wire_rejects_bad_tags_with_offsets ... ok
test proto_wire_rejects_string_and_nested_access_to_non_delimited_fields ... ok
test proto_wire_rejects_varint_overflow_with_offset ... ok
test proto_wire_reports_truncation_with_exact_errors ... ok
test proto_wire_never_panics_on_pseudo_random_buffers ... ok
test proto_wire_real_top_level_shape_of_known_steps ... ok
test proto_wire_real_nested_navigation_on_tool_result_step ... ok
test proto_wire_parses_every_real_payload_and_matches_step_columns ... ok

test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s

     Running tests\running974_test.rs (src-tauri\target\debug\deps\running974_test-b552918319bb8a30.exe)

running 6 tests
test r0_record_with_long_output_is_not_utf8_and_short_one_is ... ok
test r2_running_command_with_short_output_does_not_leak_record_bytes ... ok
test r3_steps_around_running_command_are_decoded ... ok
test r1_running_command_with_long_output_reads_as_empty_text ... ok
test r4_own_text_of_running_command_wins_over_record ... ok
test r5_finished_steps_still_take_plain_text_and_reject_broken_text ... ok

test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

     Running tests\session_ipc_test.rs (src-tauri\target\debug\deps\session_ipc_test-4bb35a02c1b0e5d4.exe)

running 32 tests
test details_propagates_discovery_errors ... ok
test details_of_corrupt_database_is_db_error ... ok
test details_unknown_session_is_typed_error_and_ids_are_never_paths ... ok
test details_dto_roundtrips_through_json ... ok
test discovery_error_codes_are_stable_for_every_variant ... ok
test ipc_error_code_is_optional_and_backward_compatible ... ok
test details_json_shape_has_exact_keys ... ok
test details_of_descriptor_only_session_is_typed_error ... ok
test list_empty_roots_is_empty_not_error ... ok
test details_reports_step_decoder_errors_with_exact_text ... ok
test details_detects_database_identity_mismatch ... ok
test list_missing_root_is_typed_error ... ok
test list_never_opens_databases ... ok
test details_marks_orphan_with_parent_missing ... ok
test list_json_shape_has_all_keys_even_when_null ... ok
test list_real_six_sessions_matches_golden ... ok
test list_descriptor_only_session_has_no_database ... ok
test list_orphan_is_root_with_parent_missing ... ok
test list_reports_invalid_descriptor_as_problem_and_keeps_the_rest ... ok
test list_unknown_subagent_state_keeps_raw_text ... ok
test details_works_across_multiple_roots_and_keeps_unknown_step_types ... ok
test list_with_real_summaries_populates_info_for_all_six_sessions ... ok
test resolve_roots_defaults_to_gemini_antigravity_under_home ... ok
test resolve_roots_errors_are_typed ... ok
test resolve_roots_uses_explicit_roots_in_order_and_ignores_home ... ok
test details_of_every_real_session_match_goldens ... ok
test list_with_bad_summary_row_reports_summary_row_problem_and_keeps_others ... ok
test list_without_summaries_file_sets_info_none_and_no_problems ... ok
test list_with_corrupt_summaries_reports_summaries_problem_and_returns_sessions ... ok
test list_is_sorted_by_cascade_id ... ok
test list_across_two_roots_merges_summaries_first_root_wins ... ok
test list_structural_errors_keep_code_and_discovery_text ... ok

test result: ok. 32 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.69s

     Running tests\session_rules947_test.rs (src-tauri\target\debug\deps\session_rules947_test-f0b179b02cbd31c9.exe)

running 9 tests
test r3c_parse_user_rules_list_state_transitions_and_closing_tags ... ok
test r3b_parse_user_rules_dedup_order_and_short_or_malformed_rule_tags ... ok
test r3d_parse_user_rules_colon_split_trim_and_reverse_header_order ... ok
test r4a_extract_session_rules_empty_none_and_incomplete_blocks ... ok
test r3a_parse_user_rules_tz_example_full_and_crlf ... ok
test r4b_extract_session_rules_binary_surround_first_complete_and_lossy_utf8 ... ok
test r2_load_session_details_from_roots_reads_session_rules_for_7363ff4a_and_null_db ... ok
test r1b_open_session_db_synthetic_with_and_without_user_rules ... ok
test r1_every_fixture_db_copy_matches_session_rules947_and_json_key ... ok

test result: ok. 9 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.16s

     Running tests\step71_extra_test.rs (src-tauri\target\debug\deps\step71_extra_test-92da68ccf708c428.exe)

running 3 tests
test x4_time_separators_and_trailing_text_after_z ... ok
test x6_partial_truncation_notice_is_not_a_notice ... ok
test x5_summary_problems_come_after_discovery_problems ... ok

test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s

     Running tests\step_72a_prompt_test.rs (src-tauri\target\debug\deps\step_72a_prompt_test-051f53bb1f3e6437.exe)

running 12 tests
test p10_user_prompt_field_19_varint_is_wire_error ... ok
test p11_user_prompt_garbage_payload_is_wire_error ... ok
test p2_user_prompt_null_payload_is_none ... ok
test p3_user_prompt_without_field_19_is_none ... ok
test p1_user_prompt_text_decoded_and_other_step_fields_stay_empty ... ok
test p4_user_prompt_field_19_without_field_2_is_none ... ok
test p5_user_prompt_empty_string_is_none ... ok
test p6_user_prompt_preserves_leading_and_trailing_whitespace ... ok
test p7_user_prompt_duplicate_field_19_is_error ... ok
test p8_user_prompt_duplicate_field_2_inside_19_is_error ... ok
test p9_user_prompt_invalid_utf8_is_wire_error ... ok
test p12_real_fixture_7363ff4a_steps_0_and_48_match_golden_and_others_none ... ok

test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s

     Running tests\step_decoder_collision_test.rs (src-tauri\target\debug\deps\step_decoder_collision_test-af103bdece716424.exe)

running 16 tests
test cancelled_result_does_not_break_neighbouring_steps ... ok
test cancelled_result_without_any_output_text_decodes_with_empty_text ... ok
test collision_does_not_hide_orphan_results ... ok
test cancelled_result_keeps_real_text_when_present ... ok
test collision_decode_steps_gives_each_result_its_own_tool_semantics ... ok
test collision_inside_one_model_step_is_allowed ... ok
test collision_result_matching_no_call_reports_mismatch_with_the_right_field ... ok
test collision_mixed_with_unique_ids_keeps_order_and_pairing ... ok
test collision_second_result_for_the_same_call_is_a_duplicate_result ... ok
test collision_same_tool_different_arguments_pair_by_arguments ... ok
test collision_results_in_reverse_order_still_pair_correctly ... ok
test collision_real_shape_of_session_55a0438d_decodes_and_pairs_by_tool ... ok
test collision_three_calls_with_one_id ... ok
test collision_unpaired_call_keeps_none_and_does_not_steal_the_other_result ... ok
test indistinguishable_duplicate_calls_are_still_an_error ... ok
test missing_result_text_for_non_cancelled_statuses_follows_td04_contract ... ok

test result: ok. 16 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

     Running tests\step_decoder_pending_test.rs (src-tauri\target\debug\deps\step_decoder_pending_test-fc139aed991da3d3.exe)

running 5 tests
test pending_steps_between_completed_steps_preserve_neighbour_texts ... ok
test pending_statuses_1_and_2_handle_missing_and_present_text_sources ... ok
test non_pending_statuses_without_sources_return_missing_tool_result_text_with_exact_ids ... ok
test live_99e20685_decodes_8_steps_with_pending_results_and_non_empty_step2 ... ok
test aoi_dump_outputs_json_with_pending_statuses_and_empty_texts_on_live_99e20685 ... ok

test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s

     Running tests\step_decoder_steps_test.rs (src-tauri\target\debug\deps\step_decoder_steps_test-028a55497f3b10bf.exe)

running 26 tests
test decode_steps_error_display_exact ... ok
test decode_steps_final_response_copy_must_match ... ok
test decode_steps_propagates_linking_errors_and_missing_payloads ... ok
test decode_steps_reads_thoughts_final_response_and_calls ... ok
test decode_steps_failed_read_does_not_break_neighbouring_steps ... ok
test decode_steps_real_read_of_missing_file_gives_error_text ... ok
test decode_steps_rejects_duplicate_and_empty_model_fields ... ok
test decode_steps_exit_code_only_for_run_command ... ok
test decode_steps_file_range_only_for_view_file ... ok
test decode_steps_result_carries_call_identity_and_status ... ok
test decode_steps_returns_one_entry_per_step_in_order ... ok
test decode_steps_rejects_duplicate_result_fields ... ok
test decode_steps_rule_g_new_formats_and_non_run_command ... ok
test decode_steps_summary_fallback_keeps_strict_structure_errors ... ok
test decode_steps_tool_result_text_sources ... ok
test decode_steps_tool_without_output_text_uses_summary ... ok
test parse_run_command_exit_cases ... ok
test decode_steps_wraps_wire_errors_in_model_and_result_fields ... ok
test parse_view_file_range_cases ... ok
test parse_view_file_range_rejects_broken_headers ... ok
test parse_run_command_exit_matches_exit_cases_table ... ok
test decode_steps_subagent_session_keeps_two_final_responses ... ok
test decode_steps_root_tool_results_have_exact_exit_codes_and_ranges ... ok
test decode_steps_root_model_turns_have_exact_thoughts_and_responses ... ok
test decode_steps_real_counters_across_all_fixtures ... ok
test decode_steps_matches_golden_for_every_real_fixture ... ok

test result: ok. 26 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.05s

     Running tests\step_decoder_test.rs (src-tauri\target\debug\deps\step_decoder_test-c68f962ee953bf17.exe)

running 14 tests
test step_decoder_error_display_exact ... ok
test step_decoder_duplicate_ids_are_errors ... ok
test step_decoder_orphan_result_is_an_error ... ok
test step_decoder_reports_missing_and_empty_required_fields ... ok
test step_decoder_detects_mismatch_between_call_and_result ... ok
test step_decoder_keeps_unknown_tools_and_ignores_other_step_types ... ok
test step_decoder_pairs_by_call_id_not_by_position ... ok
test step_decoder_unpaired_call_has_no_result ... ok
test step_decoder_wraps_wire_errors_with_context ... ok
test step_decoder_validates_arguments_json ... ok
test step_decoder_multi_call_steps_pair_results_by_call_id ... ok
test step_decoder_root_file_calls_have_exact_paths_and_ranges ... ok
test step_decoder_real_session_without_some_result_steps_reports_none ... ok
test step_decoder_matches_golden_for_every_real_fixture ... ok

test result: ok. 14 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s

     Running tests\subagent_links_extra2_test.rs (src-tauri\target\debug\deps\subagent_links_extra2_test-9787372b352dc8c3.exe)

running 1 test
test x5_each_whitespace_before_and_after_colon ... ok

test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

     Running tests\subagent_links_extra_test.rs (src-tauri\target\debug\deps\subagent_links_extra_test-538bc0383b62b2a1.exe)

running 3 tests
test x2_none_sender_is_unlinked_with_and_without_own_parent ... ok
test x1_missing_opening_quote_is_bad_result ... ok
test x3_roots_own_parent_comes_from_session_db_and_identity_error_is_loud ... ok

test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.07s

     Running tests\subagent_links_test.rs (src-tauri\target\debug\deps\subagent_links_test-2e536bc852f86ce7.exe)

running 19 tests
test p2_3_result_matching_rules_and_recovery ... ok
test p2_6_send_message_instructions_and_bad_arguments ... ok
test p2_5_duplicate_child_across_calls_and_within_batch ... ok
test p2_1_and_2_invoke_shapes_batch_multi_calls_empty_strings_and_extra_keys ... ok
test p2_6_manage_subagents_kill_kill_all_list_and_errors ... ok
test p2_2_bad_arguments_for_every_invalid_shape ... ok
test p2_4_result_id_formats_and_errors ... ok
test p2_7_reports_linking_own_parent_and_kinds ... ok
test p2_8_problems_sorting_and_child_always_none ... ok
test p1_links_real_json_cases_match_expect ... ok
test p3_summarize_child_db_non_sqlite_is_db_error ... ok
test p3_summarize_child_db_duplicate_parent_field_is_identity_error ... ok
test p3_summarize_child_db_empty_steps_and_telemetry ... ok
test p4_ipc_missing_some_children_sets_db_found_false ... ok
test p4_ipc_corrupt_child_db_does_not_break_orchestrator ... ok
test p3_summarize_child_db_normal_with_real_telemetry_rows ... ok
test p4_ipc_child_reports_different_parent_in_own_db ... ok
test p4_ipc_own_parent_hides_parent_assignment_from_unlinked_reports ... ok
test p4_ipc_all_real_fixtures_match_ipc_golden_by_path_and_roots ... ok

test result: ok. 19 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.29s

     Running tests\subagent_sessions101_test.rs (src-tauri\target\debug\deps\subagent_sessions101_test-010aa670e6cd5aca.exe)

running 11 tests
test s1b_roots_multiple_roots_and_descriptor_only_session_without_db ... ok
test s7_json_shape_exact_keys_null_fields_and_roundtrip ... ok
test s8_tauri_command_registered_in_lib_rs_and_does_not_touch_session_cache ... ok
test s6_empty_ids_skips_discovery_while_non_empty_propagates_root_not_found ... ok
test s3b_boundary_valid_ids_length_1_and_100_and_allowed_charset ... ok
test s2_preserves_order_and_duplicates_and_reports_unknown_as_not_found ... ok
test s3_invalid_ids_rejected_in_both_modes_and_never_escape_directory ... ok
test s4_near_db_loads_siblings_ignores_anchor_existence_and_handles_missing_parent ... ok
test s9_fixture_originals_have_no_wal_shm_and_temp_copies_are_read_only ... ok
test s1_roots_real_subagents_and_parent_match_open_session_db_with_child_none ... ok
test s5_db_read_errors_return_per_item_error_without_breaking_siblings ... ok

test result: ok. 11 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.31s

     Running tests\summaries_extra_test.rs (src-tauri\target\debug\deps\summaries_extra_test-4bbcddce9bebf859.exe)

running 3 tests
test x1_more_invalid_times ... ok
test x2_row_problems_follow_conversation_id_order_and_real_step_count_is_bad ... ok
test x3_wal_original_is_not_opened ... ok

test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.03s

     Running tests\summaries_test.rs (src-tauri\target\debug\deps\summaries_test-74deaa1b1d844652.exe)

running 8 tests
test parse_summary_time_invalid_returns_none ... ok
test parse_summary_time_valid_examples ... ok
test parse_workspace_uris_cases ... ok
test read_conversation_summaries_missing_file_returns_ok_none ... ok
test read_conversation_summaries_real_fixture_copy_unchanged_and_exact ... ok
test read_conversation_summaries_db_errors_include_original_path ... ok
test read_conversation_summaries_reads_uncheckpointed_wal_row ... ok
test read_conversation_summaries_synthetic_with_real_schema_filters_bad_rows ... ok

test result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s

     Running tests\telemetry_extra_test.rs (src-tauri\target\debug\deps\telemetry_extra_test-ecc5ab89b09b7eea.exe)

running 5 tests
test e1_retries_nonzero_is_read_from_field_14 ... ok
test e3_cache_write_and_all_usage_fields_are_summed_in_totals_and_models ... ok
test e2_compaction_by_cache_ttl_reason_1_is_listed ... ok
test e4_unknown_fields_of_every_wire_type_are_skipped_on_all_levels ... ok
test e5_json_field_names_match_ts_types ... ok

test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

     Running tests\telemetry_test.rs (src-tauri\target\debug\deps\telemetry_test-b01a12e861246412.exe)

running 10 tests
test t3_step_indices_packed_and_unpacked ... ok
test t2_fixture_executor_metadata_rows_match_expected ... ok
test t4_duration_seconds_only_and_nanos_only_and_absent ... ok
test t5_model_identity_label_all_four_cases ... ok
test t7_executor_unknown_reason_all_enums_and_execution_error ... ok
test t9_calls_with_usage_excludes_call_without_usage ... ok
test t8_model_grouping_order_and_compactions_on_fixture_rows ... ok
test t6_undecoded_all_five_cases_preserve_neighboring_rows ... ok
test t1_fixture_gen_metadata_rows_match_expected ... ok
test t10_fixture_db_7363ff4a_matches_expected_across_all_three_paths ... ok

test result: ok. 10 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.17s

     Running tests\timetravel_read43_test.rs (src-tauri\target\debug\deps\timetravel_read43_test-4828aa82c71d5d50.exe)

running 34 tests
test p10_fixture_r2_full_no_newline ... ok
test p10_fixture_r3_partial_bytes ... ok
test p10_fixture_r1_full_then_edit ... ok
test p10_fixture_r4_range ... ok
test p10_fixture_contains_all_six_cases ... ok
test p1_timestamps_full_read_matches_plain_across_bodies ... ok
test p10_fixture_r5_full_small ... ok
test p3_blank_line_before_timestamps ... ok
test p3_blank_line_between_timestamps ... ok
test p2_timestamps_full_read_with_no_newline_marker ... ok
test p3_both_completed_at_is_not_stripped ... ok
test p3_both_created_at_is_not_stripped ... ok
test p3_leading_space_line1_only ... ok
test p10_fixture_r6_old_format ... ok
test p3_leading_space_line2_only ... ok
test p3_missing_space_after_colon_line1_only ... ok
test p3_missing_space_after_colon_line2_only ... ok
test p3_only_completed_at_is_not_stripped ... ok
test p3_only_created_at_is_not_stripped ... ok
test p3_reversed_order_is_not_stripped ... ok
test p3_timestamps_after_header_are_not_stripped ... ok
test p3_two_pairs_in_a_row_are_not_stripped ... ok
test p3_wrong_case_line1_only ... ok
test p3_wrong_case_line2_only ... ok
test p3_wrong_name_line1_only ... ok
test p3_wrong_name_line2_only ... ok
test p4_timestamp_values_empty_arbitrary_and_trailing_cr ... ok
test p6_timestamps_before_non_full_or_error_responses_give_no_content ... ok
test p7a_content_lines_with_timestamp_prefixes_preserved_without_response_timestamps ... ok
test p5_short_timestamp_responses_return_no_content_without_panic ... ok
test p7b_content_lines_with_timestamp_prefixes_preserved_with_response_timestamps ... ok
test p8_view_file_plain_is_full_and_with_timestamps_is_rejected ... ok
test p9_read_with_timestamps_then_edit_file_and_intermediate_snapshot ... ok
test p1b_length_limit_applies_after_stripping_timestamps ... ok

test result: ok. 34 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s

     Running tests\window_control89_test.rs (src-tauri\target\debug\deps\window_control89_test-2b3d7f6a43625ba6.exe)

running 6 tests
test c2_unknown_actions_are_errors ... ok
test c1_known_actions ... ok
test c3_command_registered_once_after_set_window_theme ... ok
test c6_window_error_code_and_text ... ok
test c4_setup_removes_system_title_bar_of_main_window ... ok
test c5_command_dispatches_window_calls ... ok

test result: ok. 6 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

     Running tests\window_theme88_test.rs (src-tauri\target\debug\deps\window_theme88_test-1f6fc9d33007c078.exe)

running 5 tests
test w1_none_follows_system ... ok
test w2_light_and_dark ... ok
test w3_unknown_values_are_errors ... ok
test w4_command_registered_once ... ok
test w5_command_uses_parser_and_window ... ok

test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

     Running tests\workspace_uri943_test.rs (src-tauri\target\debug\deps\workspace_uri943_test-69324b31621acd73.exe)

running 5 tests
test w5_json_dto_without_field_7_always_has_null_workspace_uri_key ... ok
test w2_load_session_details_from_roots_reads_workspace_uri ... ok
test w3_synthetic_single_field_7_positions_and_raw_value ... ok
test w1_real_fixtures_expose_exact_workspace_uri_and_keep_parent_id ... ok
test w4_synthetic_absent_duplicate_invalid_or_other_field_returns_none_without_error ... ok

test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.44s

   Doc-tests antigravity_inspector_lib

running 0 tests

test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

