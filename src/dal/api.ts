

export type GlobalTaskListItemDto = {
  id: string,
  title: string | null,
  boardId: string,
  status: number,
  priority: number,
  addedAt: string,
  attachmentsCount: number,
  description?: string | null,
  boardTitle?: string | null,
  isDone?: boolean
}

export type GlobalTaskListItemJsonApiData = {
  id: string,
  type: string,
  attributes: GlobalTaskListItemDto,
  isDone?: boolean
}

export type GetTasksResponse = {
  data: GlobalTaskListItemJsonApiData[]
}

export type GetTaskResponse = {
  data: GlobalTaskListItemJsonApiData
}

export type GetTaskOutputData = {
  data: GlobalTaskListItemJsonApiData
}

export type TaskDetailsProps = {
  selectedTaskId: string | null
  boardId: string | null
}

export const getTask = (selectedTaskId: string, boardId: string): Promise<GetTaskOutputData> => {
  const promise: Promise<GetTaskOutputData> = fetch(`https://trelly.it-incubator.app/api/1.0/boards/${boardId}/tasks/${selectedTaskId}`, {
      headers: {
        'api-key': 'cd0ba852-5994-421e-9ff9-ba6270d823bf'
      }
    }).then(res => res.json())
  return promise;
}

export const getTasks = (): Promise<GetTasksResponse> => {
  const promise: Promise<GetTasksResponse> = fetch('https://trelly.it-incubator.app/api/1.0/boards/tasks', {
    headers: {
      'api-key': 'cd0ba852-5994-421e-9ff9-ba6270d823bf'
    }
  }).then(res => res.json())
  return promise;
}