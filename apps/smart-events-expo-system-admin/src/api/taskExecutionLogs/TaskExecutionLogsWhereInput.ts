import { StringNullableFilter } from "../../util/StringNullableFilter";
import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";
import { StringFilter } from "../../util/StringFilter";
import { JsonFilter } from "../../util/JsonFilter";
import { BooleanNullableFilter } from "../../util/BooleanNullableFilter";

export type TaskExecutionLogsWhereInput = {
  errorField?: StringNullableFilter;
  executionTime?: DateTimeNullableFilter;
  id?: StringFilter;
  output?: JsonFilter;
  success?: BooleanNullableFilter;
  task?: StringNullableFilter;
};
